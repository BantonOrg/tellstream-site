// Public profile card; separate from legacy private bio/location fields.
import { authenticated, credentials, database, query, reply, fail, sameOrigin, imageKind, publicUrl, putFile } from './media/index.js';
const allowedHosts=new Set(['tellstream.banton.org','tellstream.org','www.tellstream.org']);
const validName=name=>typeof name==='string'&&/^[A-Za-z0-9 _-]{1,60}$/.test(name);
const cardKey=name=>'profile-cards/'+encodeURIComponent(name)+'/card.json';
const picturePrefix=name=>'avatars/'+encodeURIComponent(name)+'/card_';
async function readCard(bucket,name){
 const obj=await bucket.get(cardKey(name));if(!obj)return {status:'',photoKey:''};
 const data=await obj.json();
 return {status:typeof data.status==='string'?data.status.slice(0,200):'',photoKey:typeof data.photoKey==='string'&&data.photoKey.startsWith(picturePrefix(name))&&/^card_[0-9a-f-]+\.(jpg|png|webp)$/.test(data.photoKey.slice(data.photoKey.lastIndexOf('/')+1))?data.photoKey:''};
}
const visible=record=>({status:record.status,picture:record.photoKey?publicUrl(record.photoKey):''});
export async function onRequestGet(context){
 const name=new URL(context.request.url).searchParams.get('username');
 if(!validName(name))return fail('Invalid chat name');
 const connection=credentials(context);if(!connection)return fail('Profile service not configured',503);
 try{
  const rows=await database(connection,query('secured_profiles',{username:name},'username'));
  if(!Array.isArray(rows)||!rows.some(x=>x.username===name))return fail('Registered member not found',404);
  return reply(visible(await readCard(context.env.MEDIA,name)));
 }catch(_){return fail('Profile temporarily unavailable',503)}
}
export async function onRequestPost(context){
 if(!allowedHosts.has(new URL(context.request.url).hostname)||!sameOrigin(context.request))return fail('Invalid request origin',403);
 if(Number(context.request.headers.get('Content-Length')||0)>550000)return fail('Picture must be 500 KB or smaller',413);
 let form;try{form=await context.request.formData()}catch(_){return fail('Invalid profile submission')}
 const status=form.get('status'),action=form.get('photoAction');
 if(typeof status!=='string'||status.length>200||!['keep','replace','remove'].includes(action))return fail('Invalid profile status or picture action');
 const auth=await authenticated(context,form.get('username'),form.get('password'));if(auth.error)return auth.error;
 const name=auth.identity.username,bucket=context.env.MEDIA;
 let newKey='';
 try{
  const old=await readCard(bucket,name);let photoKey=old.photoKey;
  if(action==='replace'){
   const file=form.get('file');if(!file||typeof file.arrayBuffer!=='function'||file.size<16||file.size>500000)return fail('Picture must be 500 KB or smaller',413);
   const bytes=new Uint8Array(await file.arrayBuffer()),ext=imageKind(bytes);if(!ext)return fail('Choose a valid JPEG, PNG or WebP picture');
   newKey=picturePrefix(name)+crypto.randomUUID()+'.'+ext;await putFile(bucket,newKey,bytes,ext);photoKey=newKey;
  }else if(action==='remove'){photoKey=''}
  const updated={status:status.trim(),photoKey};
  try{await bucket.put(cardKey(name),JSON.stringify(updated),{httpMetadata:{contentType:'application/json'}})}
  catch(err){if(newKey)await bucket.delete(newKey);throw err}
  if(old.photoKey&&old.photoKey!==photoKey){try{await bucket.delete(old.photoKey)}catch(_){console.warn('[profile-card] Old image cleanup failed')}}
  return reply(visible(updated));
 }catch(_){return fail('Profile could not be saved',503)}
}
