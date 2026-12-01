const MAX_BYTES=500000;
export async function compressPhoto(file){
 if(!file||!file.type.startsWith('image/'))throw Error('Choose a picture.');
 if(file.size>50*1024*1024)throw Error('Choose an image smaller than 50 MB.');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Cannot read this picture.');
  let scale=Math.min(1,720/Math.max(img.naturalWidth,img.naturalHeight));
  const canvas=document.createElement('canvas');
  for(let pass=0;pass<5;pass++){
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   for(const quality of [.88,.75,.6,.45]){const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',quality));if(blob&&blob.size<=MAX_BYTES)return blob}
   scale*=.75;
  }
  throw Error('Could not compress the picture below 500 KB.');
 }finally{URL.revokeObjectURL(url)}
}
async function request(url,options){
 const res=await fetch(url,{credentials:'same-origin',cache:'no-store',...options});
 const data=await res.json();if(!res.ok||data.error)throw Error(data.error||'Profile unavailable.');return data;
}
export function createChatProfileCard({resolveRegistered,ownCredentials,canMessage,message}){
 const $=id=>document.getElementById(id);
 const dialog=$('profileCardModal'),form=$('profileCardForm'),edit=$('profileCardEdit'),dm=$('profileCardMessage'),photo=$('profileCardAvatar'),placeholder=$('profileCardPlaceholder'),status=$('profileCardStatus'),feedback=$('profileCardFeedback'),input=$('profileCardPhotoInput'),statusInput=$('profileCardStatusInput'),save=$('profileCardSave');
 let target='',record=null,generation=0,photoGeneration=0,preview='',newPhoto=null,action='keep',busy=false,processing=false;
 function clearPreview(){if(preview)URL.revokeObjectURL(preview);preview=''}
 function picture(src){photo.hidden=!src;placeholder.hidden=!!src;if(src)photo.src=src;else photo.removeAttribute('src')}
 photo.addEventListener('error',()=>picture(''));
 function showRecord(){clearPreview();picture(record?.picture||'');status.textContent=record?.status||'';status.hidden=!status.textContent;form.hidden=true;edit.hidden=!record||!ownCredentials(target);dm.hidden=!record||!canMessage(target);feedback.textContent=''}
 function resetEdit(){photoGeneration++;processing=false;newPhoto=null;action='keep';input.value='';save.disabled=false;showRecord()}
 function close(){if(busy)return;generation++;resetEdit();if(dialog.open)dialog.close();target='';record=null}
 async function open(name){
  const registered=resolveRegistered(name);if(!registered||busy)return;
  const gen=++generation;photoGeneration++;clearPreview();record=null;target=registered;newPhoto=null;action='keep';processing=false;form.hidden=true;edit.hidden=true;dm.hidden=true;save.disabled=false;input.value='';
  $('profileCardUsername').textContent=registered;picture('');status.hidden=true;feedback.textContent='Loading profile…';
  if(!dialog.open)dialog.showModal();
  try{const data=await request('/api/profile-card?username='+encodeURIComponent(registered));if(gen!==generation)return;record=data;showRecord()}
  catch(e){if(gen===generation)feedback.textContent=e.message}
 }
 edit.addEventListener('click',()=>{if(!record||!ownCredentials(target))return;resetEdit();statusInput.value=record.status||'';status.hidden=true;form.hidden=false;edit.hidden=true;dm.hidden=true;statusInput.focus()});
 dm.addEventListener('click',()=>{const name=target;if(canMessage(name)){close();message(name)}});
 input.addEventListener('change',async()=>{
  const file=input.files?.[0];if(!file)return;
  const gen=generation,seq=++photoGeneration;processing=true;save.disabled=true;feedback.textContent='Preparing picture…';
  try{const blob=await compressPhoto(file);if(gen!==generation||seq!==photoGeneration)return;clearPreview();newPhoto=blob;action='replace';preview=URL.createObjectURL(blob);picture(preview);feedback.textContent='Picture ready ('+Math.ceil(blob.size/1000)+' KB).'}
  catch(e){if(gen===generation&&seq===photoGeneration)feedback.textContent=e.message}
  finally{if(gen===generation&&seq===photoGeneration){processing=false;save.disabled=false}}
 });
 $('profileCardRemove').addEventListener('click',()=>{photoGeneration++;processing=false;save.disabled=false;clearPreview();newPhoto=null;action='remove';input.value='';picture('');feedback.textContent='Picture will be removed when saved.'});
 $('profileCardCancel').addEventListener('click',()=>{if(!busy)resetEdit()});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||processing)return;const auth=ownCredentials(target);if(!auth){feedback.textContent='Sign in to edit your profile.';return}
  const body=new FormData();body.set('username',auth.username);body.set('password',auth.password);body.set('status',statusInput.value.trim());body.set('photoAction',action);if(newPhoto&&action==='replace')body.set('file',newPhoto,'profile.jpg');
  busy=true;for(const el of form.elements)el.disabled=true;feedback.textContent='Saving…';
  try{record=await request('/api/profile-card',{method:'POST',body});resetEdit()}
  catch(err){feedback.textContent=err.message}
  finally{busy=false;for(const el of form.elements)el.disabled=false}
 });
 $('profileCardClose').addEventListener('click',close);
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 return {open,close};
}
