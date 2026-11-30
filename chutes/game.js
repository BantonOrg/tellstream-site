'use strict';

const BOARD={width:3600,height:3600};
const GRID={left:155.25,top:192.25,width:3317.5,height:3127.5,tileWidth:331.75,tileHeight:312.75};
const DISPLAY_CAL_WIDTH=1823;
const BU_PER_PX=BOARD.width/DISPLAY_CAL_WIDTH;

const ASSETS={
 pits:[{src:'imgs/pit1.png',w:268,h:274},{src:'imgs/pit2.png',w:266,h:276},{src:'imgs/pit3.png',w:282,h:273}],
 pitExit:{src:'imgs/pit_exit.png',w:284,h:289},
 diag1:{src:'imgs/diag1.png',w:353,h:315},diag2:{src:'imgs/diag2.png',w:316,h:312},
 tree2:{src:'imgs/2lvl_tree.png',w:293,h:417,levels:2,dxPx:0,dyPx:10},
 tree3:{src:'imgs/3lvl_tree.png',w:288,h:585,levels:3,dxPx:5,dyPx:4},
 tree4:{src:'imgs/4lvl_tree.png',w:370,h:713,levels:4,dxPx:37,dyPx:-7},
 pieces:[{src:'imgs/green_piece.png',w:259,h:489},{src:'imgs/yellow_piece.png',w:265,h:485},{src:'imgs/red_piece.png',w:268,h:490},{src:'imgs/blue_piece.png',w:270,h:490}],
 dice:[{src:'imgs/dice-corrected/die1.svg',w:260,h:275},{src:'imgs/dice-corrected/die2.svg',w:260,h:275},{src:'imgs/dice-corrected/die3.svg',w:260,h:275},{src:'imgs/dice-corrected/die4.svg',w:260,h:275},{src:'imgs/dice-corrected/die5.svg',w:260,h:275},{src:'imgs/dice-corrected/die6.svg',w:260,h:275}],
 plaque:{src:'imgs/plaque.png',w:1207,h:662},
 startBG:{src:'imgs/_mainBG.jpg'}
};
const CAL={
 pit:{scale:1.30,anchorX:50,anchorY:50,dx:0,dy:0},
 pitExit:{scale:1.30,anchorX:50,anchorY:50,dx:0,dy:0},
 diag:{scale:1.30,anchorX:0,anchorY:100,dx:-100.7131102578,dy:0},
 tree:{scale:2.0,anchorX:40.45,anchorY:94.45,dx:-23.6972024136,dy:-43.4448710916},
 piece:{scale:.40},die:{width:470}
};

let boardDesign=null;
const players=ASSETS.pieces.map((asset,index)=>({asset,index,square:1,hidden:false,finished:false,finishPlace:null}));
let currentPlayer=0,rolling=false,gameStarted=false;
let finishCount=0;
const CAMERA={minZoom:1,maxZoom:1,padding:260,leadMs:500};

function pct(v,axis=3600){return v/axis*100}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
async function assetMoveTo(player,target){player.square=target;renderPieces();await sleep(420)}
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function squareToCell(square){const rb=Math.floor((square-1)/10),i=(square-1)%10,col=rb%2===0?i:9-i;return{rowFromBottom:rb,rowFromTop:9-rb,col}}
function cellToSquare(rowFromBottom,col){if(rowFromBottom<0||rowFromBottom>9||col<0||col>9)return null;const i=rowFromBottom%2===0?col:9-col;return rowFromBottom*10+i+1}
function squareCenter(s){const c=squareToCell(s);return{x:GRID.left+c.col*GRID.tileWidth+GRID.tileWidth/2,y:GRID.top+c.rowFromTop*GRID.tileHeight+GRID.tileHeight/2}}
function squareBottomLeft(s){const c=squareToCell(s);return{x:GRID.left+c.col*GRID.tileWidth,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight}}
function squareBottomRight(s){const c=squareToCell(s);return{x:GRID.left+(c.col+1)*GRID.tileWidth,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight}}
function squareBottomCenter(s){const p=squareBottomLeft(s);return{x:p.x+GRID.tileWidth/2,y:p.y}}
function treeTarget(square,levels){const c=squareToCell(square);return cellToSquare(c.rowFromBottom+levels,c.col)}
function diagTarget(square,vertical,horizontal){
 const c=squareToCell(square);
 const nr=c.rowFromBottom+(vertical==='up'?1:-1);
 const nc=c.col+(horizontal==='right'?2:-2);
 if(nr<0||nr>9||nc<0||nc>9)return null;
 return cellToSquare(nr,nc);
}
function diagVisualAnchor(diag){
 const from=squareToCell(diag.square),to=squareToCell(diag.target);
 const lower=from.rowFromBottom<to.rowFromBottom?from:to;
 const midCol=(from.col+to.col)/2;
 const anchorSquare=cellToSquare(lower.rowFromBottom,midCol);
 const lowerToUpperRight=(to.rowFromBottom>from.rowFromBottom?to.col>from.col:from.col>to.col);
 return{anchorSquare,mirror:!lowerToUpperRight};
}
function pitExitSquare(square){const c=squareToCell(square),row=c.rowFromBottom-3;if(row<0)return null;return cellToSquare(row,Math.floor(Math.random()*10))}

function rectForAsset(asset,cal,point,extraDx=0,extraDy=0){const w=asset.w*cal.scale,h=asset.h*cal.scale;return{x:point.x+cal.dx+extraDx-w*cal.anchorX/100,y:point.y+cal.dy+extraDy-h*cal.anchorY/100,w,h}}
function padded(r,pad){return{x:r.x-pad,y:r.y-pad,w:r.w+pad*2,h:r.h+pad*2}}
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function insideGrid(r){return r.x>=GRID.left&&r.y>=GRID.top&&r.x+r.w<=GRID.left+GRID.width&&r.y+r.h<=GRID.top+GRID.height}

// Fixed board: endpoints are independent of the artwork and shared by every client.
function generateBoard(){
 return {version:2,trees:[],pits:[],diags:[],
 ladders:[{square:60,target:79},{square:55,target:75},{square:17,target:44},{square:13,target:50}],
 snakes:[{square:98,target:77},{square:93,target:49},{square:56,target:27},{square:39,target:1},{square:14,target:9}]};
}

function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function playerBounds(player,squareOverride=null){
 const s=squareOverride??player.square,c=squareToCell(s),a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;
 const x=GRID.left+c.col*GRID.tileWidth+GRID.tileWidth*.5;
 const y=GRID.top+(c.rowFromTop+1)*GRID.tileHeight-GRID.tileHeight*.035;
 return{x:x-w/2,y:y-h,w,h};
}
function cameraTarget(overrides=null){
 const visible=players.filter(p=>!p.hidden&&!p.finished);
 if(!visible.length)visible.push(...players.filter(p=>!p.hidden));
 if(!visible.length)return{zoom:1,left:0,top:0};
 let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
 visible.forEach(p=>{
  const override=overrides&&overrides.has(p.index)?overrides.get(p.index):null;
  const r=playerBounds(p,override);
  minX=Math.min(minX,r.x);minY=Math.min(minY,r.y);maxX=Math.max(maxX,r.x+r.w);maxY=Math.max(maxY,r.y+r.h);
 });
 minX=clamp(minX-CAMERA.padding,0,BOARD.width);minY=clamp(minY-CAMERA.padding,0,BOARD.height);
 maxX=clamp(maxX+CAMERA.padding,0,BOARD.width);maxY=clamp(maxY+CAMERA.padding,0,BOARD.height);
 const spanX=Math.max(1,maxX-minX),spanY=Math.max(1,maxY-minY);
 let zoom=Math.min(CAMERA.maxZoom,BOARD.width/spanX,BOARD.height/spanY);
 zoom=clamp(zoom,CAMERA.minZoom,CAMERA.maxZoom);
 const viewW=BOARD.width/zoom,viewH=BOARD.height/zoom;
 const centerX=(minX+maxX)/2,centerY=(minY+maxY)/2;
 const left=clamp(centerX-viewW/2,0,BOARD.width-viewW);
 const top=clamp(centerY-viewH/2,0,BOARD.height-viewH);
 return{zoom,left,top};
}
function applyCamera(target,instant=false){
 const world=document.getElementById('boardWorld');
 if(!world)return;
 const old=world.style.transition;
 if(instant)world.style.transition='none';
 const tx=-target.left*target.zoom/BOARD.width*100;
 const ty=-target.top*target.zoom/BOARD.height*100;
 world.style.transform=`translate(${tx}%,${ty}%) scale(${target.zoom})`;
 if(instant)requestAnimationFrame(()=>{world.style.transition=old||''});
}
let cameraLocked=false;
function updateCamera(overrides=null,instant=false,force=false){
 if(cameraLocked&&!force)return;
 applyCamera(cameraTarget(overrides),instant);
}
async function beginActionCamera(overrides=null){
 cameraLocked=false;
 updateCamera(overrides);
 cameraLocked=true;
 await sleep(CAMERA.leadMs);
}
function endActionCamera(){
 cameraLocked=false;
 updateCamera();
}

function makeImg(layer,asset,r,cls='board-asset'){const img=document.createElement('img');img.className=cls;img.src=asset.src;img.alt='';img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`;img.style.width=`${pct(r.w)}%`;img.style.height=`${pct(r.h)}%`;layer.appendChild(img);return img}
function renderDesign(){
 const f=document.getElementById('pitDiagLayer'),t=document.getElementById('treeLayer');
 f.replaceChildren();t.replaceChildren();
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 3600 3600');
 svg.setAttribute('width','100%');svg.setAttribute('height','100%');
 svg.innerHTML='<defs><linearGradient id="bamboo"><stop stop-color="#78400f"/><stop offset=".25" stop-color="#d98a22"/><stop offset=".48" stop-color="#ffe49a"/><stop offset=".75" stop-color="#b86a19"/><stop offset="1" stop-color="#60300b"/></linearGradient><linearGradient id="scales"><stop stop-color="#58310c"/><stop offset=".4" stop-color="#e0a32f"/><stop offset=".6" stop-color="#f1c267"/><stop offset="1" stop-color="#513115"/></linearGradient><filter id="shadow"><feDropShadow dx="12" dy="18" stdDeviation="12" flood-opacity=".65"/></filter></defs>';
 function el(tag,attrs,parent=svg){const e=document.createElementNS(svg.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.appendChild(e);return e}
 for(const link of boardDesign.ladders||[]){
  const a=squareCenter(link.square),b=squareCenter(link.target),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
  const g=el('g',{filter:'url(#shadow)'});
  const line=(x1,y1,x2,y2,w,stroke)=>el('line',{x1,y1,x2,y2,stroke,'stroke-width':w,'stroke-linecap':'round'},g);
  for(const off of [-52,52])line(a.x+nx*off,a.y+ny*off,b.x+nx*off,b.y+ny*off,35,'url(#bamboo)');
  const n=Math.max(3,Math.round(len/125));
  for(let i=0;i<=n;i++){const x=a.x+dx*i/n,y=a.y+dy*i/n;line(x-nx*52,y-ny*52,x+nx*52,y+ny*52,25,'url(#bamboo)');for(const off of [-52,52])for(const k of [-9,0,9]){const cx=x+nx*(off+k),cy=y+ny*(off+k);line(cx-dx/len*17,cy-dy/len*17,cx+dx/len*17,cy+dy/len*17,7,'#e8d2a0')}}
 }
 for(const link of boardDesign.snakes||[]){
  const a=squareCenter(link.square),b=squareCenter(link.target),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
  const g=el('g',{filter:'url(#shadow)'});
  const pts=Array.from({length:65},(_,i)=>{const t=i/64,amp=Math.min(115,len*.16)*Math.sin(Math.PI*t)*Math.sin(t*Math.PI*5);return{x:a.x+dx*t+nx*amp,y:a.y+dy*t+ny*amp}});
  for(let i=64;i>0;i--){const p=pts[i],q=pts[i-1],w=8+78*(1-i/65);el('line',{x1:p.x,y1:p.y,x2:q.x,y2:q.y,stroke:i%10<4?'#342718':'url(#scales)','stroke-width':w,'stroke-linecap':'round'},g)}
  const angle=Math.atan2(-dy,-dx)*180/Math.PI;
  const head=el('g',{transform:'translate('+a.x+' '+a.y+') rotate('+angle+')'},g);
  el('ellipse',{rx:74,ry:46,fill:'url(#scales)',stroke:'#51300d','stroke-width':6},head);
  for(const y of [-25,25]){el('circle',{cx:30,cy:y,r:10,fill:'#f9da65'},head);el('ellipse',{cx:33,cy:y,rx:3,ry:8,fill:'#14100b'},head)}
 }
 f.appendChild(svg);
}

function pieceSlots(n){return n===1?[.5]:n===2?[.34,.66]:n===3?[.2,.5,.8]:[.14,.38,.62,.86]}
function pieceRectAtSquare(player,square,slot=.5){const c=squareToCell(square),a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;return{x:GRID.left+c.col*GRID.tileWidth+GRID.tileWidth*slot,y:GRID.top+(c.rowFromTop+1)*GRID.tileHeight-GRID.tileHeight*.035,w,h}}
function pieceRect(player,slot=.5){return pieceRectAtSquare(player,player.square,slot)}
function renderPieces(){const l=document.getElementById('pieceLayer');l.replaceChildren();const groups=new Map();players.filter(p=>!p.hidden).forEach(p=>{if(!groups.has(p.square))groups.set(p.square,[]);groups.get(p.square).push(p)});for(const [s,g] of groups){const slots=pieceSlots(g.length);g.forEach((p,i)=>{const r=pieceRect(p,slots[i]),img=document.createElement('img');img.className='player-piece';img.dataset.player=String(p.index);img.src=p.asset.src;img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`;img.style.width=`${pct(r.w)}%`;img.style.height=`${pct(r.h)}%`;l.appendChild(img)})}}
function playerElement(player){return document.querySelector(`#pieceLayer .player-piece[data-player="${player.index}"]`)}
function slotForPlayerOnSquare(player,square){const group=players.filter(p=>!p.hidden&&p.square===square).sort((a,b)=>a.index-b.index),i=group.indexOf(player);return pieceSlots(Math.max(1,group.length))[Math.max(0,i)]??.5}
async function slidePlayerStep(player,nextSquare,duration=205){let img=playerElement(player);if(!img){renderPieces();img=playerElement(player)}const slot=slotForPlayerOnSquare(player,player.square),r=pieceRectAtSquare(player,nextSquare,slot);img.style.transition=`left ${duration}ms linear, top ${duration}ms linear`;requestAnimationFrame(()=>{img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`});await sleep(duration);player.square=nextSquare;renderPieces()}
async function slideDirect(player,target,duration=480){let img=playerElement(player);if(!img){renderPieces();img=playerElement(player)}const r=pieceRectAtSquare(player,target,.5);img.style.transition=`left ${duration}ms ease-in-out, top ${duration}ms ease-in-out`;requestAnimationFrame(()=>{img.style.left=`${pct(r.x)}%`;img.style.top=`${pct(r.y)}%`});await sleep(duration);player.square=target;renderPieces()}
async function moveTo(player,target){const dir=target>player.square?1:-1;while(player.square!==target)await slidePlayerStep(player,player.square+dir)}
async function assetMoveTo(player,target){await slideDirect(player,target)}
function createDie(face){const a=ASSETS.dice[face-1],w=CAL.die.width,h=w*a.h/a.w,img=document.createElement('img');img.className='die';img.src=a.src;img.style.width=`${pct(w)}%`;img.style.height=`${pct(h)}%`;return img}
async function throwDie(finalFace){
 const layer=document.getElementById('dieLayer');layer.replaceChildren();
 const img=createDie(finalFace);
 // dieLayer is a fixed screen/viewport layer, outside the zoomed boardWorld.
 // These are viewport percentages, so the die is always visible regardless of camera pan/zoom.
 const startX=14+Math.random()*18,startY=18+Math.random()*24;
 const endX=42+Math.random()*20,endY=42+Math.random()*18;
 img.style.left=`${startX}%`;img.style.top=`${startY}%`;
 img.style.transform='translate(-50%,-50%) rotate(0deg) scale(.82)';layer.appendChild(img);
 const duration=1550,start=performance.now(),turns=4+Math.random()*3;
 return new Promise(resolve=>{let lastFace=0;function frame(now){
  const t=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-t,3),arc=-Math.sin(Math.PI*t)*14;
  const x=startX+(endX-startX)*ease,y=startY+(endY-startY)*ease+arc;
  img.style.left=`${x}%`;img.style.top=`${y}%`;
  img.style.transform=`translate(-50%,-50%) rotate(${turns*360*ease}deg) scale(${.82+.18*ease})`;
  if(now-lastFace>80&&t<.88){img.src=ASSETS.dice[Math.floor(Math.random()*6)].src;lastFace=now}
  if(t<1)requestAnimationFrame(frame);else{img.src=ASSETS.dice[finalFace-1].src;img.style.transform=`translate(-50%,-50%) rotate(${Math.round(turns)*360}deg) scale(1)`;resolve()}
 }requestAnimationFrame(frame)})
}
async function pitAnimation(player,pitSquare,exitSquare=null,resolveLanding=true){
 const low=document.getElementById('pitPieceLayer'),exitLayer=document.getElementById('pitExitLayer');
 const dest=exitSquare??pitExitSquare(pitSquare);
 const current=playerElement(player);
 const startRect=pieceRectAtSquare(player,pitSquare,slotForPlayerOnSquare(player,pitSquare));
 player.hidden=true;renderPieces();low.replaceChildren();exitLayer.replaceChildren();

 // FALL: start exactly where the piece was standing. The pit itself never moves.
 const a=player.asset,w=a.w*CAL.piece.scale,h=a.h*CAL.piece.scale;
 const fall=document.createElement('img');
 fall.className='player-piece pit-fall';fall.src=a.src;fall.alt='';
 fall.style.left=`${pct(startRect.x)}%`;fall.style.top=`${pct(startRect.y)}%`;
 fall.style.width=`${pct(w)}%`;fall.style.height=`${pct(h)}%`;
 low.appendChild(fall);
 requestAnimationFrame(()=>{
  fall.style.top=`${pct(startRect.y+GRID.tileHeight*.20)}%`;
  fall.style.transform='translate(-50%,-100%) rotate(540deg) scale(.10)';
  fall.style.opacity='0';
 });
 await sleep(1050);
 low.replaceChildren();

 // Pick the random exit. The turn camera was framed and locked before this action began.
 player.square=dest;

 const ea=ASSETS.pitExit,er=rectForAsset(ea,CAL.pitExit,squareCenter(dest));
 makeImg(exitLayer,ea,er);

 // TEMPORARY MASK: clip the piece to the destination square while it slides
 // down from the physical square above. The clip lives below the pit-exit layer.
 const dc=squareToCell(dest);
 const clip=document.createElement('div');clip.className='pit-emerge-mask';
 clip.style.left=`${pct(GRID.left+dc.col*GRID.tileWidth)}%`;
 clip.style.top=`${pct(GRID.top+dc.rowFromTop*GRID.tileHeight)}%`;
 clip.style.width=`${pct(GRID.tileWidth)}%`;clip.style.height=`${pct(GRID.tileHeight)}%`;
 low.appendChild(clip);

 const rise=document.createElement('img');rise.className='pit-emerge-piece';rise.src=a.src;rise.alt='';
 rise.style.width=`${w/GRID.tileWidth*100}%`;rise.style.height=`${h/GRID.tileHeight*100}%`;
 rise.style.left='50%';
 // Feet begin one whole physical square above the destination and slide to normal feet position.
 rise.style.top='-3.5%';
 clip.appendChild(rise);
 requestAnimationFrame(()=>{rise.style.top='96.5%'});
 await sleep(820);

 low.replaceChildren();exitLayer.replaceChildren();
 player.hidden=false;renderPieces();
 if(resolveLanding)await handleLanding(player);
}
async function handleLanding(player){
 const link=[...(boardDesign.ladders||[]),...(boardDesign.snakes||[])].find(x=>x.square===player.square);
 if(!link)return;
 await window.CHUTES_MP?.broadcastAnimation?.({type:'direct',seat:window.CHUTES_MP.seat,target:link.target});
 await assetMoveTo(player,link.target);
}

async function showPlaqueMessage(message,duration=1350){
 const l=document.getElementById('messageLayer');l.replaceChildren();
 const img=document.createElement('img');img.className='plaque-message';img.src=ASSETS.plaque.src;img.alt='';l.appendChild(img);
 const text=document.createElement('div');text.className='plaque-text';text.textContent=message;
 const extraTurn=message.includes('Have another go');
 if(extraTurn){img.classList.add('plaque-extra');text.classList.add('plaque-extra-text')}
 l.appendChild(text);
 await sleep(duration);
 l.replaceChildren();
}
function remainingPlayers(){return players.filter(p=>!p.hidden&&!p.finished)}
function nextActivePlayer(afterIndex){
 for(let step=1;step<=players.length;step++){
  const i=(afterIndex+step)%players.length;
  if(!players[i].hidden&&!players[i].finished)return i;
 }
 return afterIndex;
}
function ordinal(n){return n===1?'1ST':n===2?'2ND':n===3?'3RD':`${n}TH`}
function updateRestartOption(){
 const b=document.getElementById('restartButton');
 if(!b)return;
 b.hidden=remainingPlayers().length>1;
}
async function finishPlayer(player,remote=false){
 if(player.finished)return;
 if(!remote)await window.CHUTES_MP?.broadcastAnimation?.({type:'finish',seat:window.CHUTES_MP.seat});
 player.finished=true;player.finishPlace=++finishCount;
 renderPieces();updateCamera();
 const message=player.finishPlace===1?`PLAYER ${player.index+1} WINS`:`PLAYER ${player.index+1} FINISHES ${ordinal(player.finishPlace)}`;
 await showPlaqueMessage(message,1900);
 updateRestartOption();
}
async function restartGame(){
 if(window.CHUTES_MP?.active){
  const b=document.getElementById('restartButton');b.disabled=true;
  try{await window.CHUTES_MP.restart()}finally{b.disabled=false}
  return;
 }
 finishCount=0;currentPlayer=0;rolling=false;gameStarted=false;
 players.forEach(p=>{p.square=1;p.hidden=false;p.finished=false;p.finishPlace=null});
 boardDesign=generateBoard();renderDesign();renderPieces();updateCamera(null,true);
 document.getElementById('dieLayer').replaceChildren();document.getElementById('messageLayer').replaceChildren();
 document.getElementById('restartButton').hidden=true;
 startCountdown();
}
async function rollTurn(){
 if(rolling||!gameStarted)return;
 if(window.CHUTES_MP?.active && window.CHUTES_MP.seat !== window.CHUTES_MP.state?.active_turn)return;
 const active=remainingPlayers();
 if(!active.length)return;
 if(players[currentPlayer].finished)currentPlayer=nextActivePlayer(currentPlayer);
 rolling=true;const b=document.getElementById('rollButton');b.disabled=true;
 const result=1+Math.floor(Math.random()*6);
 await window.CHUTES_MP?.broadcastAnimation?.({type:'roll',seat:window.CHUTES_MP.seat,roll:result});
 await throwDie(result);await sleep(180);
 const p=players[currentPlayer];
 if(p.square+result<=100){
   await window.CHUTES_MP?.broadcastAnimation?.({type:'move',seat:window.CHUTES_MP.seat,target:p.square+result});
  // Frame the complete dice destination before anything moves, then lock the camera
  // for the entire movement + any chained tree/diagonal/pit action.
  await beginActionCamera(new Map([[p.index,p.square+result]]));
  await moveTo(p,p.square+result);
  await handleLanding(p);
  endActionCamera();
 }
 if(p.square===100){
  await finishPlayer(p);
  const left=remainingPlayers();
  // Once only one player remains, their final place is already determined.
  // End the game immediately instead of forcing the last player to play alone.
  if(p.finishPlace===1){
   
   b.disabled=true;b.textContent='GAME OVER';rolling=false;gameStarted=false;updateRestartOption();
   await syncMultiplayerGameOver(result,p);
   return;
  }
  currentPlayer=nextActivePlayer(p.index);
  await syncMultiplayerTurn(result,p);
  b.disabled=false;rolling=false;return;
 }
 if(result===6){
   await window.CHUTES_MP?.broadcastAnimation?.({type:'extra',seat:window.CHUTES_MP.seat});
  await showPlaqueMessage('Well done ! Have another go !');
  await syncMultiplayerTurn(result,p,true);
  b.disabled=false;rolling=false;return;
 }
 currentPlayer=nextActivePlayer(currentPlayer);
 await syncMultiplayerTurn(result,p);
 b.disabled=false;rolling=false;
}
function showCountdown(value){
 const l=document.getElementById('startOverlay');
 let frame=l.querySelector('.start-frame');
 let text=l.querySelector('.start-countdown');
 if(!frame){
  l.replaceChildren();
  frame=document.createElement('div');frame.className='start-frame';l.appendChild(frame);
  const img=document.createElement('img');img.className='start-screen';img.src=ASSETS.startBG.src;img.alt='';frame.appendChild(img);
  text=document.createElement('div');text.className='start-countdown';frame.appendChild(text);
 }
 text.textContent=`Game starts in ${value}`;
}
async function startCountdown(){
 const b=document.getElementById('rollButton');b.disabled=true;
 const restart=document.getElementById('restartButton');restart.hidden=true;
 const l=document.getElementById('startOverlay');l.style.display='flex';l.classList.remove('fading');
 for(let n=10;n>=0;n--){showCountdown(n);await sleep(1000)}
 const text=l.querySelector('.start-countdown');
 if(text)text.style.opacity='0';
 l.classList.add('fading');
 await sleep(900);
 l.replaceChildren();
 l.style.display='none';
 gameStarted=true;b.disabled=false;
}

async function syncMultiplayerTurn(roll, movedPlayer, keepTurn=false){
 if(!window.CHUTES_MP?.active)return;
 const state=window.CHUTES_MP.state, ps=structuredClone(state.players||{});
 players.forEach((p,i)=>{if(ps['player'+(i+1)]){ps['player'+(i+1)].square=p.square;ps['player'+(i+1)].finished=p.finished;ps['player'+(i+1)].finish_place=p.finishPlace}});
 const nextSeat=keepTurn?window.CHUTES_MP.seat:(currentPlayer+1);
 await window.CHUTES_MP.update({players:ps,active_turn:nextSeat,finish_order:players.filter(p=>p.finished).sort((a,b)=>a.finishPlace-b.finishPlace).map(p=>p.index+1),last_action:{type:'roll',seat:window.CHUTES_MP.seat,roll,final_square:movedPlayer.square,at:Date.now()}});
}

async function syncMultiplayerGameOver(roll,movedPlayer){
 if(!window.CHUTES_MP?.active)return;
 const state=window.CHUTES_MP.state,ps=structuredClone(state.players||{});
 players.forEach((p,i)=>{if(ps['player'+(i+1)]){ps['player'+(i+1)].square=p.square;ps['player'+(i+1)].finished=p.finished;ps['player'+(i+1)].finish_place=p.finishPlace}});
 await window.CHUTES_MP.update({
  game_state:'finished',active_turn:0,players:ps,
  finish_order:players.filter(p=>!p.hidden&&p.finished).sort((a,b)=>a.finishPlace-b.finishPlace).map(p=>p.index+1),
  last_action:{type:'game_over',seat:window.CHUTES_MP.seat,roll,final_square:movedPlayer.square,at:Date.now()}
 });
}

function init(){
 boardDesign=generateBoard();renderDesign();renderPieces();updateCamera(null,true);
 document.getElementById('rollButton').addEventListener('click',rollTurn);
 document.getElementById('restartButton').addEventListener('click',restartGame);
 updateRestartOption();
 // Multiplayer lobby controls when the game becomes visible and starts.
}
document.addEventListener('DOMContentLoaded',init);
