/*
 * ShutterBox MK-II
 * A Bluetooth remote for Sony Alpha cameras that runs in the browser.
 * MIT License. See README.md for credits and third-party licences.
 *
 * Sections: icons, key sounds, Bluetooth, app state, display, menu, keys, switches, fit-to-screen.
 */
'use strict';

// ---------- Display icons: Material Symbols (Apache 2.0), inlined so the app works offline ----------
var IC={"single": ["M492-277h60v-406H409v60h83v346ZM180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm0-600v600-600Z"], "bulb": ["M579-381q41-41 41-99t-41-99q-41-41-99-41t-99 41q-41 41-41 99t41 99q41 41 99 41t99-41Zm-240.5 42.5Q280-397 280-480t58.5-141.5Q397-680 480-680t141.5 58.5Q680-563 680-480t-58.5 141.5Q563-280 480-280t-141.5-58.5ZM200-450H40v-60h160v60Zm720 0H760v-60h160v60ZM450-760v-160h60v160h-60Zm0 720v-160h60v160h-60ZM262-658l-100-97 43-44 96 100-39 41Zm494 496-98-100 41-41 99 98-42 43Zm-99-537 98-99 44 42-99 98-43-41ZM162-205l99-98 42 42-98 99-43-43Zm318-275Z"], "lapse": ["M480-200q117 0 198.5-81.5T760-480q0-117-81.5-198.5T480-760v280L289-280q37 39 87 59.5T480-200Zm0 120q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z"], "timer": ["M360-860v-60h240v60H360Zm90 447h60v-230h-60v230ZM340.5-109.5Q275-138 226-187t-77.5-114.5Q120-367 120-441t28.5-139.5Q177-646 226-695t114.5-77.5Q406-801 480-801q67 0 126 22.5T711-716l51-51 42 42-51 51q36 40 61.5 97T840-441q0 74-28.5 139.5T734-187q-49 49-114.5 77.5T480-81q-74 0-139.5-28.5Zm352-119Q780-316 780-441t-87.5-212.5Q605-741 480-741t-212.5 87.5Q180-566 180-441t87.5 212.5Q355-141 480-141t212.5-87.5ZM480-440Z"], "bt": ["M197-197q-54-54-85.5-126.5T80-480q0-84 31.5-156.5T197-763l43 43q-46 46-73 107.5T140-480q0 71 26.5 132T240-240l-43 43Zm113-113q-32-32-51-75.5T240-480q0-51 19-94.5t51-75.5l43 43q-24 24-38.5 56.5T300-480q0 38 14 70t39 57l-43 43Zm113.5-113.5Q400-447 400-480t23.5-56.5Q447-560 480-560t56.5 23.5Q560-513 560-480t-23.5 56.5Q513-400 480-400t-56.5-23.5ZM650-310l-43-43q24-24 38.5-56.5T660-480q0-38-14-70t-39-57l43-43q32 32 51 75.5t19 94.5q0 50-19 93.5T650-310Zm113 113-43-43q46-46 73-107.5T820-480q0-71-26.5-132T720-720l43-43q54 55 85.5 127.5T880-480q0 83-31.5 155.5T763-197Z"], "af": ["M148-257q-32-48-50-104.5T80-480q0-63 18-119t50-104l50 34q-27 41-42.5 88.5T140-480q0 53 15.5 101t42.5 89l-50 33Zm162-53q-70-70-70-170t70-170q70-70 170-70t170 70q70 70 70 170t-70 170q-70 70-170 70t-170-70Zm500 53-49-33q27-41 42.5-89T819-480q0-53-15.5-100.5T761-669l49-34q32 48 50.5 104T879-480q0 62-18.5 118.5T810-257Z"], "rec": ["M612-348q54-54 54-132t-54-132q-54-54-132-54t-132 54q-54 54-54 132t54 132q54 54 132 54t132-54ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Z"], "cam": ["M480-267q72 0 121-49t49-121q0-73-49-121.5T480-607q-73 0-121.5 48.5T310-437q0 72 48.5 121T480-267Zm0-60q-48 0-79-31.5T370-437q0-48 31-79t79-31q47 0 78.5 31t31.5 79q0 47-31.5 78.5T480-327ZM140-120q-24 0-42-18t-18-42v-513q0-23 18-41.5t42-18.5h147l73-87h240l73 87h147q23 0 41.5 18.5T880-693v513q0 24-18.5 42T820-120H140Z"], "nocam": ["m833-41-79-79H140q-25 0-42.5-17.5T80-180v-513q0-25 17.5-42.5T140-753h67v86L26-848l43-43L876-84l-43 43Zm47-125L646-400q8-43-3-84.5T601-557q-31-31-72.5-41.5T444-602L290-756l70-84h240l73 87h147q25 0 42.5 17.5T880-693v527ZM480-266q26 0 51-7.5t47-22.5L340-534q-15 22-22.5 47t-7.5 51q0 71 49.5 120.5T480-266Zm0-60q-46 0-78-32t-32-78q0-22 8-42t24-36l156 156q-16 16-36 24t-42 8Z"]};
var svg=(k,extra='')=>`<svg viewBox="0 -960 960 960" aria-hidden="true">${IC[k].map(p=>`<path d="${p}"/>`).join('')}${extra}</svg>`;
var ICON={single:svg('single'),bulb:svg('bulb'),lapse:svg('lapse'),timer:svg('timer'),bt:svg('bt'),af:svg('af'),rec:svg('rec'),cam:svg('cam'),nocam:svg('nocam')};
IC.tune=["M427-120v-225h60v83h353v60H487v82h-60Zm-307-82v-60h247v60H120Zm187-166v-82H120v-60h187v-84h60v226h-60Zm120-82v-60h413v60H427Zm166-165v-225h60v82h187v60H653v83h-60Zm-473-83v-60h413v60H120Z"];ICON.tune=svg('tune');
IC.lock=["M220-80q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634h70v-96q0-78.85 55.61-134.42Q401.21-920 480.11-920q78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220Zm314.5-222.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM350-634h260v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08v96Z"];ICON.lock=svg('lock');
var MODE={single:'SINGLE',bulb:'BULB',lapse:'TIMELAPSE',timer:'TIMER'};

// ---------- Key sounds: made with Web Audio, no sample files ----------
// Each sound is a filtered noise click (the plastic) plus a short falling sine (the body).
const Sound=(()=>{
 let ctx=null,noise=null,on=true,muted=()=>false;
 try{on=localStorage.getItem('sbSound')!=='off'}catch(_){}
 function init(){
  if(ctx){if(ctx.state==='suspended')ctx.resume();return;}
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  ctx=new AC();
  noise=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate);
  const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
 }
 const jit=x=>x*(1+(Math.random()*2-1)*.04);
 function hit(t,o,rel){
  const out=ctx.createGain(); out.gain.value=1; out.connect(ctx.destination);
  if(o.n){ // click: [filter Hz, length s, level, Q]
   const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain(),L=o.n[1];
   src.buffer=noise; bp.type='bandpass'; bp.frequency.value=jit(o.n[0]); bp.Q.value=o.n[3]??1.2;
   g.gain.setValueAtTime(o.n[2],t); g.gain.exponentialRampToValueAtTime(.0001,t+L);
   src.connect(bp).connect(g).connect(out); src.start(t,Math.random()*.05); src.stop(t+L+.01);
  }
  if(o.b){ // body: [start Hz, end Hz, length s, level]
   const os=ctx.createOscillator(),g=ctx.createGain(),L=o.b[2]; os.type='sine';
   os.frequency.setValueAtTime(jit(o.b[0]),t); os.frequency.exponentialRampToValueAtTime(o.b[1],t+L);
   g.gain.setValueAtTime(o.b[3],t); g.gain.exponentialRampToValueAtTime(.0001,t+L);
   os.connect(g).connect(out); os.start(t); os.stop(t+L+.01);
  }
 }
 const S={
  smallDown:[{n:[2500,.018,.33],b:[190,95,.035,.35]}], smallUp:[{n:[3350,.012,.13]}],
  darkDown:[{n:[1950,.02,.3],b:[160,80,.04,.4]}],      darkUp:[{n:[2650,.012,.12]}],
  shootDown:[{n:[1350,.032,.3,.9],b:[120,55,.08,.65]}],shootUp:[{n:[2050,.02,.15],b:[150,90,.03,.15]}],
  latchDown:[{n:[1800,.024,.33],b:[150,70,.05,.5]}],
  latchSet:[{n:[2800,.01,.18]},{d:.028,n:[2200,.014,.21],b:[210,120,.02,.15]}], // tick, then the lock seats
  latchFree:[{n:[3600,.03,.11,.7]}],                                            // spring lets go
  slide:[{n:[1250,.04,.07,.6]},{d:.03,n:[2300,.012,.2],b:[220,140,.02,.12]}],   // scrape, then the detent
 };
 return {
  play(name){ if(!on||muted()) return; init(); if(!ctx) return; const t=ctx.currentTime+.002; for(const h of S[name]) hit(t+(h.d||0),h); },
  get:()=>on,
  set(v){on=v;try{localStorage.setItem('sbSound',v?'on':'off')}catch(_){}},
  muteWhen(fn){muted=fn;},
 };
})();

// ---------- Bluetooth: Sony camera remote service ----------
// Commands are written to FF01; FF02 notifies focus, shutter and record state.
// Shutter, focus, record and C1 are well known. Zoom and manual-focus codes come from the community
// (github.com/coral/freemote); if T/W act the wrong way round on your camera, swap them in CMD below.
const SERVICE='8000ff00-ff00-ffff-ffff-ffffffffffff';
const CMD_CHAR='0000ff01-0000-1000-8000-00805f9b34fb';
const STATUS_CHAR='0000ff02-0000-1000-8000-00805f9b34fb';
const CMD={
 focusDown:[0x01,0x07], focusUp:[0x01,0x06],
 shutterDown:[0x01,0x09], shutterUp:[0x01,0x08],
 recDown:[0x01,0x0f], recUp:[0x01,0x0e],
 c1Down:[0x01,0x21], c1Up:[0x01,0x20],
 teleDown:[0x02,0x45,0x20], teleUp:[0x02,0x44,0x00],   // zoom in (power zoom lenses)
 wideDown:[0x02,0x47,0x20], wideUp:[0x02,0x46,0x00],   // zoom out
 farDown:[0x02,0x6d,0x20],  farUp:[0x02,0x6c,0x00],    // manual focus towards infinity
 nearDown:[0x02,0x6b,0x20], nearUp:[0x02,0x6a,0x00],   // manual focus closer
};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const Cam={device:null,known:null,cmd:null,manual:false,busy:false,queue:Promise.resolve(),onChange:()=>{},onStatus:()=>{}};
// Writes are queued so two key presses never collide inside the GATT stack.
function send(code){
 const job=Cam.queue.then(async()=>{
  if(!Cam.cmd) throw new Error('Not connected');
  const data=new Uint8Array(code);
  if(Cam.cmd.writeValueWithResponse) await Cam.cmd.writeValueWithResponse(data); else await Cam.cmd.writeValue(data);
 });
 Cam.queue=job.catch(()=>{});
 return job;
}
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+' timed out')),ms))]);
async function gattConnect(){
 const server=await withTimeout(Cam.device.gatt.connect(),10000,'Connect');
 const service=await server.getPrimaryService(SERVICE);
 Cam.cmd=await service.getCharacteristic(CMD_CHAR);
 try{
  const s=await service.getCharacteristic(STATUS_CHAR);
  await s.startNotifications();
  s.addEventListener('characteristicvaluechanged',e=>{const v=new Uint8Array(e.target.value.buffer);if(v[0]===0x02)Cam.onStatus(v[1],v[2]===0x20);});
 }catch(_){/* status is optional; shooting still works */}
 Cam.known=Cam.device;
}
function wire(d){ if(d._wired) return; d._wired=true; d.addEventListener('gattserverdisconnected',onDrop); }
async function connectCamera(){
 Cam.manual=false;
 if(Cam.known){ // fast path: a camera this browser already has permission for
  Cam.device=Cam.known; wire(Cam.device);
  try{await gattConnect();return true;}catch(_){try{Cam.device.gatt.disconnect()}catch(_){}Cam.cmd=null;}
 }
 Cam.device=await navigator.bluetooth.requestDevice({
  filters:[{namePrefix:'ILCE'},{manufacturerData:[{companyIdentifier:0x012d}]}],
  optionalServices:[SERVICE],
 });
 wire(Cam.device); await gattConnect(); return true;
}
async function onDrop(){
 Cam.cmd=null; Cam.onChange('lost');
 if(Cam.manual) return;
 for(let i=1;i<=5;i++){
  if(Cam.manual) return;
  Cam.onChange('retry',i);
  try{await gattConnect();Cam.onChange('back');return;}catch(_){await sleep(1500*i);}
 }
 Cam.onChange('gone');
}
function disconnectCamera(){ Cam.manual=true; if(Cam.device&&Cam.device.gatt.connected) Cam.device.gatt.disconnect(); }
async function rememberedCamera(){
 if(!navigator.bluetooth||!navigator.bluetooth.getDevices) return null;
 try{const list=await navigator.bluetooth.getDevices();return list.find(x=>(x.name||'').startsWith('ILCE'))||list[0]||null;}catch(_){return null;}
}
// One full shot. Returns true only if the whole sequence was sent.
async function shoot(af=true){
 while(Cam.busy) await sleep(20);
 if(!Cam.cmd) return false;
 Cam.busy=true;
 try{
  await send(CMD.focusDown); if(af) await sleep(350);
  await send(CMD.shutterDown); await sleep(120);
  await send(CMD.shutterUp); await sleep(50);
  if(!st.af) await send(CMD.focusUp);   // keep focus locked if the AF key is still held
  return true;
 }catch(_){return false;}
 finally{Cam.busy=false;}
}
const tap=async(down,up,gap=100)=>{try{await send(down);await sleep(gap);await send(up);}catch(_){}};

// ---------- App state ----------
const R=document.getElementById('remote'),$=id=>document.getElementById(id);
const lT=$('lT'),lM=$('lM'),lB=$('lB'),LCD=$('lcdLive'),lList=$('lList');
const HAS_BT=!!navigator.bluetooth;
const fmt=s=>s>=60?`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:`${s}s`;
const LISTS={timer:[2,3,5,10,15,20,30,45,60],bulb:[0,5,10,15,20,30,45,60,90,120,180,240,300,600,900,1200,1800],interval:[1,2,3,4,5,6,8,10,15,20,30,45,60,90,120,180,300,600],every:[2,3,4,5,6,8,10,15,20,30,45,60,90,120,180,300]};
const DEF={timer:{dur:10,shots:1,every:5},bulb:{auto:0},lapse:{interval:5,shots:20,delay:3}};
const st={menu:false,about:false,mi:0,confirm:false,af:false,afLock:false,mode:'single',shots:0,conn:false,search:false,cam:'',
 locked:false,focus:false,rec:false,recT:0,edit:0,run:null,v:JSON.parse(JSON.stringify(DEF)),msg:null,msgT:null};
try{const saved=JSON.parse(localStorage.getItem('sbValues')||'null');if(saved)for(const m in DEF)Object.assign(st.v[m],saved[m]||{});}catch(_){}
const saveValues=()=>{try{localStorage.setItem('sbValues',JSON.stringify(st.v))}catch(_){}};
const FIELDS={single:[],timer:['dur','shots','every'],bulb:['auto'],lapse:['interval','shots','delay']};
const fields=()=>st.mode==='timer'&&st.v.timer.shots===1?['dur','shots']:FIELDS[st.mode]; // EVERY only matters with 2+ shots
const NAMES={dur:'DELAY',every:'EVERY',auto:'AUTO-CLOSE',interval:'INTERVAL',shots:'SHOTS',delay:'DELAY'};
const show=(k,v)=>k==='auto'?(v?fmt(v):'OFF'):k==='shots'?String(v).padStart(st.mode==='timer'?2:3,'0'):fmt(v);
function flash(m,ms=1600){st.msg=m;clearTimeout(st.msgT);st.msgT=setTimeout(()=>{st.msg=null;render();},ms);render();}

// ---------- Display ----------
const p2=n=>String(n).padStart(2,'0'), p3=n=>String(n).padStart(3,'0'), mmss=x=>`${p2(Math.floor(x/60))}:${p2(x%60)}`;
// Each part of the display is only rewritten when its content changes, so a running scroll isn't cut off by a clock tick.
lT.innerHTML='<span class="chip fill mode"></span><span class="grp"></span>';
lB.innerHTML='<span class="stat"></span><span class="chip fill cam"></span>';
const S={mode:lT.children[0],grp:lT.children[1],stat:lB.children[0],cam:lB.children[1]};
const mq=t=>`<span class="mq"><span class="mqi">${t}</span></span>`;
function put(el,h){if(el._h===h)return;el.innerHTML=h;el._h=h;el._new=true;}
const fresh=()=>[...Object.values(S),lM].forEach(e=>e._new=false);
// After a key press, changed text that doesn't fit scrolls to its end and back twice (like a bus sign), then rests clipped.
function marquee(){
 if(document.documentElement.classList.contains('rm')){fresh();return;}
 for(const el of Object.values(S)){ if(!el._new) continue; el._new=false;
  for(const m of el.querySelectorAll('.mq')){ const t=m.firstElementChild, d=t.scrollWidth-m.clientWidth; if(d<2) continue;
   const move=d/36*1000,h1=1000,h2=1400,T=h1+move+h2+move,X=`translateX(${-d}px)`,Z='translateX(0)';
   t.animate([{transform:Z,offset:0},{transform:Z,offset:h1/T},{transform:X,offset:(h1+move)/T},{transform:X,offset:(h1+move+h2)/T},{transform:Z,offset:1}],{duration:T,iterations:2,easing:'ease-in-out'});}}
}

// ---------- Menu: settings on the display ----------
// + / − move the arrow, SET changes the row, hold CLEAR resets it, MENU exits.
const APP={name:'SHUTTERBOX MK-II',ver:'v1.0',by:'RAHUL SUDHAKARAN',repo:'github.com/rahul-sudha/Shutterbox'};
const MENU=[
 {k:'sound', label:'SOUND', vals:['ON','OFF'], def:'ON'},
 {k:'bright',label:'BRIGHTNESS', vals:['LOW','MID','HIGH'], def:'MID'},
 {k:'motion',label:'MOTION', vals:['AUTO','REDUCED'], def:'AUTO'},
 {k:'theme', label:'THEME', vals:['GREEN','AMBER','ICE','LCD'], def:'GREEN'},
 {k:'awake', label:'KEEP AWAKE', vals:['ON','OFF'], def:'ON'},
 {k:'afshoot',label:'AF ON SHOOT', vals:['ON','OFF'], def:'ON'},
 {k:'forget',label:'FORGET CAMERA', action:true},
 {k:'about', label:'ABOUT', info:'VIEW'},
];
const cfg={}; MENU.forEach(m=>{if(m.vals)cfg[m.k]=m.def;});
try{Object.assign(cfg,JSON.parse(localStorage.getItem('sbCfg')||'{}'))}catch(_){}
cfg.sound=Sound.get()?'ON':'OFF';
const LUM={LOW:.6,MID:.8,HIGH:1};
const mqRM=matchMedia('(prefers-reduced-motion: reduce)');
// Keep the screen on while a camera is connected (iOS pauses the page when the phone locks).
let wl=null;
async function wake(){
 try{
  if(cfg.awake==='ON'&&st.conn&&'wakeLock' in navigator&&document.visibilityState==='visible'){ if(!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null);} }
  else if(wl){const w=wl;wl=null;await w.release();}
 }catch(_){wl=null;}
}
document.addEventListener('visibilitychange',wake);
function applyCfg(){
 const H=document.documentElement;
 Sound.set(cfg.sound==='ON');
 H.style.setProperty('--lum',LUM[cfg.bright]);
 H.classList.toggle('rm',cfg.motion==='REDUCED'||(cfg.motion==='AUTO'&&mqRM.matches));
 H.dataset.lcd=cfg.theme.toLowerCase();
 wake();
 try{localStorage.setItem('sbCfg',JSON.stringify(cfg))}catch(_){}
}
mqRM.addEventListener&&mqRM.addEventListener('change',applyCfg);
const camName=()=>(Cam.known&&Cam.known.name)||'';
const menuVal=m=>m.vals?cfg[m.k]:m.action?(st.confirm?'SET AGAIN':(camName()||'NONE')):m.info;
function menuMove(d){if(st.about)return;st.confirm=false;st.mi=Math.max(0,Math.min(MENU.length-1,st.mi+d));st.msg=null;render();}
async function forgetCamera(){
 const d=Cam.known; stopRun(); disconnectCamera();
 try{if(d&&d.forget)await d.forget();}catch(_){}
 Cam.known=null;Cam.device=null;st.cam='';st.conn=false;flash('CAMERA FORGOTTEN');
}
function menuSet(){
 if(st.about){if(APP.repo)window.open('https://'+APP.repo,'_blank','noopener');else flash('LINK COMING SOON');return;}
 const m=MENU[st.mi];
 if(m.vals){const i=m.vals.indexOf(cfg[m.k]);cfg[m.k]=m.vals[(i+1)%m.vals.length];applyCfg();st.msg=null;render();return;}
 if(m.action){
  if(!Cam.known){flash('NO CAMERA SAVED');return;}
  if(!st.confirm){st.confirm=true;render();clearTimeout(st.cT);st.cT=setTimeout(()=>{st.confirm=false;render();},3000);return;}
  st.confirm=false;forgetCamera();return;
 }
 st.about=true;render();
}
function menuReset(){if(st.about){st.about=false;render();return;}const m=MENU[st.mi];if(!m.vals){flash('NOTHING TO RESET');return;}cfg[m.k]=m.def;applyCfg();flash(m.label+' RESET');}
function menuView(){
 const N=5,top=Math.max(0,Math.min(MENU.length-N,st.mi-2));
 return MENU.slice(top,top+N).map((m,j)=>{const i=top+j;return `<div class="li${i===st.mi?' on':''}"><i></i><span class="lb">${m.label}</span><span class="va">${menuVal(m)}</span></div>`;}).join('');
}
function aboutView(){
 const link=APP.repo?`<a href="https://${APP.repo}" target="_blank" rel="noopener">${APP.repo.toUpperCase()}</a>`:'GITHUB LINK COMING SOON';
 return `<div class="ab"><div class="ab1">${APP.name}<span>${APP.ver}</span></div><div>BLUETOOTH REMOTE FOR SONY ALPHA CAMERAS</div><div>MADE BY ${APP.by} · OPEN SOURCE</div><div class="ab2">${link}</div></div>`;
}
applyCfg();

// ---------- Render ----------
function lcd(){
 LCD.classList.toggle('menu',st.menu);
 LCD.classList.toggle('about',st.menu&&st.about);
 if(st.menu){
  put(S.mode,ICON.tune+mq('MENU'));
  put(S.grp,`<span class="mpos">${st.msg||(st.about?'ABOUT':`${st.mi+1}/${MENU.length}`)}</span>`);
  put(S.stat,st.about?'<i></i>'+mq('PRESS MENU TO EXIT'):'');
  put(lList,st.about?aboutView():menuView());
  return;
 }
 const r=st.run,v=st.v[st.mode]||{},f=fields(),cur=f[st.edit];
 const part=k=>{const t=show(k,v[k]);return k===cur&&!r&&!st.rec?`<span class="sel">${t}</span>`:t;};
 let main,sub='',stat,dot='',full=false;
 if(r&&r.kind==='timer'){main=p2(r.left);sub=r.n>1?`${p2(r.i)}/${p2(r.n)}`:'';}
 else if(r&&r.kind==='bulb'){main=mmss(r.el);sub=st.v.bulb.auto?'/'+mmss(st.v.bulb.auto):'';}
 else if(r&&r.kind==='lapse'){main=p3(r.i);sub='/'+p3(st.v.lapse.shots);}
 else if(st.rec) main=mmss(st.recT);
 else if(st.mode==='single') main=p3(st.shots);
 else if(st.mode==='timer'){main=part('dur');sub='×'+part('shots')+(v.shots>1?' · '+part('every'):'');}
 else if(st.mode==='bulb'){main=part('auto');sub='AUTO-CLOSE';}
 else {main=part('interval');sub='×'+part('shots')+' +'+part('delay');}
 if(st.msg){stat=st.msg.replace(/^● /,'');full=true;dot=r?'blink':'';}
 else if(!st.conn){stat=HAS_BT?'PRESS CONNECT':'USE CHROME OR BLUEFY';dot='hollow';}
 else if(st.locked) stat='KEYS LOCKED';
 else if(r){dot='blink';stat=r.kind==='timer'?(r.i?`NEXT ${r.left}s`:'SHOOT TO CANCEL'):r.kind==='bulb'?(st.v.bulb.auto?`CLOSES IN ${fmt(Math.max(0,st.v.bulb.auto-r.el))}`:'SHUTTER OPEN'):r.next>0?`NEXT ${r.next}s${r.missed?` · ${r.missed} MISSED`:''}`:'SHOOTING';}
 else if(st.rec){stat='RECORDING';dot='blink';}
 else stat=f.length?`SET ${NAMES[cur]} + −`:'READY';
 put(S.mode,ICON[st.mode]+mq(MODE[st.mode]));
 put(S.grp,`${st.locked?`<span class="lockic">${ICON.lock}</span>`:''}<span class="chip ${st.conn?'on':'off'}">${ICON.bt}BT</span><span class="chip ${(st.af||st.afLock)&&st.conn?'on':'off'}">${ICON.af}AF</span><span class="chip ${st.rec?'on blink':'off'}">${ICON.rec}REC</span>`);
 put(lM,main+(sub?`<small>${sub}</small>`:''));
 put(S.stat,`<i class="${dot}"></i>`+mq(stat));
 put(S.cam,st.conn?ICON.cam+mq(st.cam||'CAMERA'):ICON.nocam+mq('NO CAMERA'));
 LCD.classList.toggle('full',full);
}
function render(){
 R.classList.toggle('menu',st.menu);
 lcd();
 document.querySelectorAll('[data-led]').forEach(d=>d.classList.toggle('on',d.dataset.led===st.mode));
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===st.mode));
 $('kRec').setAttribute('aria-pressed',st.rec);
 const sl=$('shootLbl'),r=st.run;
 sl.className='sl'+(r&&r.kind==='timer'?' num':'');
 sl.textContent=r?(r.kind==='timer'?r.left:r.kind==='bulb'?'CLOSE':'STOP'):(st.mode==='bulb'?'OPEN':st.mode==='lapse'?'START':'SHOOT');
 $('connLed').className='dot blue kled'+(st.conn?' on':st.search?' search':'');
}

// ---------- Camera events ----------
Cam.onStatus=(what,on)=>{
 if(what===0x3f){st.afLock=on;if(st.af)flash(on?'FOCUS LOCKED':'FOCUSING',on?1600:60000);else render();}
 else if(what===0xd5){if(st.rec!==on)setRec(on);}
};
Cam.onChange=(kind,n)=>{
 if(kind==='lost'){
  const was=st.run; stopRun(); if(was&&was.kind==='bulb')flash('LINK LOST · CHECK SHUTTER',3000);
  st.conn=false;st.af=false;st.afLock=false;st.search=!Cam.manual;
  if(Cam.manual){flash('DISCONNECTED');} else render();
 }
 else if(kind==='retry'){st.search=true;st.msg=`RECONNECTING ${n}/5`;render();}
 else if(kind==='back'){st.search=false;st.conn=true;st.cam=camName();wake();flash('RECONNECTED');}
 else if(kind==='gone'){st.search=false;flash('CAMERA LOST · PRESS CONNECT',4000);}
 wake();
};
async function onConnectKey(){
 if(!HAS_BT){flash('NO BLUETOOTH · USE CHROME OR BLUEFY',3000);return;}
 if(st.conn){stopRun();disconnectCamera();return;}
 if(st.search) return;
 st.search=true;st.msg='SEARCHING…';render();
 try{
  await connectCamera();
  st.search=false;st.conn=true;st.cam=camName();wake();flash('CONNECTED · '+(st.cam||'CAMERA'));
 }catch(e){
  st.search=false;st.conn=false;
  flash(e&&e.name==='NotFoundError'?'NO CAMERA CHOSEN':'CONNECT FAILED · TRY AGAIN',2400);
 }
}

// ---------- Keys ----------
// Keys always press physically; gate() decides whether a press does anything, and says why not.
const EDIT=['kSet','kPlus','kMinus','kClear'];
const NEEDS_CAM=['kShoot','kAF','kT','kW','kC1','kRec'];
function gate(el){
 const id=el.id,r=st.run;
 if(st.locked) return 'KEYS LOCKED';
 if(id==='kMenu') return r?'STOP FIRST TO OPEN MENU':null;
 if(id==='kConn') return r?'STOP FIRST':null;
 if(st.menu&&(EDIT.includes(id)||id==='kShoot'||el.dataset.mode)) return null;   // the menu works without a camera
 if(NEEDS_CAM.includes(id)&&!st.conn) return HAS_BT?'NO CAMERA · PRESS CONNECT':'NO BLUETOOTH · USE CHROME OR BLUEFY';
 if(el.dataset.mode) return r?'STOP FIRST TO CHANGE MODE':null;
 if(EDIT.includes(id)){ if(!FIELDS[st.mode].length) return '● KEYS WORK IN TIMER, BULB, LAPSE'; if(r) return 'STOP FIRST TO CHANGE VALUES'; }
 if((id==='kAF'||id==='kRec')&&r&&r.kind!=='timer') return 'NOT AVAILABLE WHILE RUNNING';
 if((id==='kT'||id==='kW')&&r&&r.kind==='bulb') return 'NOT AVAILABLE DURING BULB';
 if(id==='kC1'&&r) return 'NOT AVAILABLE WHILE RUNNING';
 return null;
}
Sound.muteWhen(()=>st.rec); // keep clicks out of the camera's audio while recording
function snd(el,phase){
 if(el.dataset.mode||el.id==='kRec'){
  if(phase==='down'){Sound.play('latchDown');return;}
  Sound.play(el.dataset.mode||el.getAttribute('aria-pressed')==='true'?'latchSet':'latchFree');return;
 }
 const k=el.id==='kShoot'?'shoot':el.classList.contains('black')?'dark':'small';
 Sound.play(k+(phase==='down'?'Down':'Up'));
}
function press(el,down,up){
 let ok=false;
 const start=()=>{fresh();el.classList.add('down');snd(el,'down');try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}const why=gate(el);ok=!why;if(why)flash(why);else down&&down();marquee();};
 const end=()=>{if(!el.classList.contains('down'))return;fresh();el.classList.remove('down');if(ok)up&&up();ok=false;snd(el,'up');marquee();};
 el.addEventListener('pointerdown',e=>{if(e.button)return;el.setPointerCapture(e.pointerId);start();});
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('contextmenu',e=>e.preventDefault());
 el._down=()=>{if(!el.classList.contains('down'))start();};el._up=end;
}
// Mode keys latch like cassette-deck buttons: the new one goes in as the old one pops out.
document.querySelectorAll('[data-mode]').forEach(b=>press(b,()=>{st.menu=false;st.about=false;if(st.mode!==b.dataset.mode){st.mode=b.dataset.mode;st.edit=0;Sound.play('latchFree');}st.msg=null;render();},null));
press($('kSet'),null,()=>{if(st.menu){menuSet();return;}st.edit=(st.edit+1)%fields().length;st.msg=null;render();});
let rep=0,repT=null;
function step(d){
 if(st.menu){menuMove(d);return;}
 const k=fields()[st.edit],v=st.v[st.mode];
 const list=k==='dur'?LISTS.timer:k==='auto'?LISTS.bulb:k==='interval'?LISTS.interval:k==='every'?LISTS.every:null;
 if(list){const i=list.indexOf(v[k]);v[k]=list[Math.max(0,Math.min(list.length-1,(i<0?0:i)+d))];}
 else if(k==='shots') v.shots=Math.max(1,Math.min(st.mode==='timer'?99:999,v.shots+d*(rep>12&&st.mode!=='timer'?10:1)));
 else if(k==='delay') v.delay=Math.max(0,Math.min(60,v.delay+d));
 saveValues();st.msg=null;render();
}
const hold=d=>{rep=0;step(d);repT=setTimeout(function go(){rep++;step(d);repT=setTimeout(go,rep>12?50:90);},420);};
const stopRep=()=>clearTimeout(repT);
press($('kMinus'),()=>hold(-1),stopRep);press($('kPlus'),()=>hold(1),stopRep);
let clrT=null,clrDone=false;
press($('kClear'),()=>{clrDone=false;if(st.menu){clrT=setTimeout(()=>{clrDone=true;menuReset();},1000);return;}
 st.msg='HOLD TO RESET…';render();clrT=setTimeout(()=>{clrDone=true;st.v[st.mode]=JSON.parse(JSON.stringify(DEF[st.mode]));st.edit=0;saveValues();flash('VALUES RESET');},1000);},
 ()=>{clearTimeout(clrT);if(!clrDone)flash(st.menu?'HOLD CLEAR TO RESET':'HOLD CLEAR 1s TO RESET');});

// ---------- Shooting ----------
const afOn=()=>cfg.afshoot==='ON';
function stopRun(msg){
 const r=st.run; if(!r) return;
 clearInterval(r.t); st.run=null;
 if(r.kind==='bulb'&&Cam.cmd){send(CMD.shutterUp).then(()=>sleep(50)).then(()=>send(CMD.focusUp)).catch(()=>{});}
 if(msg) flash(msg); else render();
}
async function single(){ if(await shoot(afOn())){st.shots++;flash('SHOT');} else flash('SHOT FAILED',2000); }
function startTimer(){
 const T=st.v.timer;
 const r=st.run={kind:'timer',n:T.shots,i:0,left:T.dur,at:Date.now()+T.dur*1000,busy:false};
 r.t=setInterval(async()=>{
  if(st.run!==r||r.busy) return;
  r.left=Math.max(0,Math.ceil((r.at-Date.now())/1000));
  if(r.left>0){render();return;}
  r.busy=true; const ok=await shoot(afOn()); r.busy=false;
  if(st.run!==r) return;
  r.i++; if(ok) st.shots++;
  if(r.i>=r.n){stopRun(r.n>1?`DONE · ${r.n} SHOTS`:(ok?'SHOT':'SHOT FAILED'));return;}
  r.at=Date.now()+T.every*1000; r.left=T.every; render();
 },200);
 render();
}
async function startBulb(){
 const auto=st.v.bulb.auto;
 try{ while(Cam.busy) await sleep(20); await send(CMD.focusDown); await sleep(200); await send(CMD.shutterDown); }
 catch(_){flash('BULB FAILED',2000);return;}
 const r=st.run={kind:'bulb',el:0,start:Date.now()};
 r.t=setInterval(()=>{
  if(st.run!==r) return;
  r.el=Math.floor((Date.now()-r.start)/1000);
  if(auto&&r.el>=auto){st.shots++;stopRun(`AUTO-CLOSED AT ${fmt(auto)}`);} else render();
 },250);
 render();
}
function startLapse(){
 const L=st.v.lapse;
 const r=st.run={kind:'lapse',i:0,missed:0,at:Date.now()+L.delay*1000,next:L.delay,busy:false};
 r.t=setInterval(async()=>{
  if(st.run!==r||r.busy) return;
  r.next=Math.max(0,Math.ceil((r.at-Date.now())/1000));
  if(r.next>0){render();return;}
  r.busy=true; const planned=r.at; const ok=await shoot(afOn()); r.busy=false;
  if(st.run!==r) return;
  r.i++; if(ok) st.shots++; else r.missed++;
  if(r.i>=L.shots){stopRun(`DONE · ${r.i-r.missed}/${L.shots} SHOTS`);return;}
  r.at=Math.max(planned+L.interval*1000,Date.now()+500); // stay on the planned rhythm
  render();
 },200);
 render();
}
// SHOOT: tap for one shot, hold for a burst (the camera's drive mode decides the burst speed).
let burstT=null,burst=null;
press($('kShoot'),()=>{
 if(st.menu) return;
 if(st.mode==='single'&&!st.run) burstT=setTimeout(async()=>{
  burst={start:Date.now(),t:null};
  try{ while(Cam.busy) await sleep(20); Cam.busy=true; await send(CMD.focusDown); if(afOn()) await sleep(350); await send(CMD.shutterDown); }catch(_){}
  if(burst) burst.t=setInterval(()=>{st.msg=`BURST ${((Date.now()-burst.start)/1000).toFixed(1)}s · RELEASE TO STOP`;render();},100);
 },420);
},async()=>{
 if(st.menu){st.menu=false;st.about=false;render();return;} // like a camera: half-press leaves the menu
 clearTimeout(burstT);
 if(burst){const b=burst;burst=null;clearInterval(b.t);
  try{await send(CMD.shutterUp);await sleep(50);if(!st.af)await send(CMD.focusUp);}catch(_){}
  Cam.busy=false;st.shots++;flash(`BURST · ${((Date.now()-b.start)/1000).toFixed(1)}s`);return;}
 if(st.run){const r=st.run;stopRun(r.kind==='timer'?(r.i?`TIMER STOPPED · ${r.i}/${r.n} SHOTS`:'TIMER CANCELLED'):r.kind==='bulb'?(st.shots++,`SHUTTER CLOSED · ${fmt(r.el)}`):`TIMELAPSE STOPPED · ${r.i} SHOTS`);return;}
 if(st.mode==='single') single();
 else if(st.mode==='timer') startTimer();
 else if(st.mode==='bulb') startBulb();
 else startLapse();
});
// AF: half-press while held, released on let go.
press($('kAF'),()=>{st.af=true;st.msg='FOCUSING';render();send(CMD.focusDown).catch(()=>{});},
 ()=>{st.af=false;st.msg=null;if(!Cam.busy&&!(st.run&&st.run.kind==='bulb'))send(CMD.focusUp).catch(()=>{});render();});
// T / W: zoom, or manual focus when the switch is on FOCUS.
for(const [id,zoom,focus,zm,fm] of [['kT','tele','far','ZOOM IN','FOCUS FAR'],['kW','wide','near','ZOOM OUT','FOCUS NEAR']]){
 let held=null;
 press($(id),()=>{held=st.focus?focus:zoom;st.msg=st.focus?fm:zm;render();send(CMD[held+'Down']).catch(()=>{});},
  ()=>{if(held)send(CMD[held+'Up']).catch(()=>{});held=null;st.msg=null;render();});
}
press($('kC1'),()=>{send(CMD.c1Down).catch(()=>{});},()=>{send(CMD.c1Up).catch(()=>{});flash('C1');});
// RECORD latches. The camera's status (when it sends one) has the final word.
let recI=null;
function setRec(on){st.rec=on;clearInterval(recI);if(on){st.recT=0;recI=setInterval(()=>{st.recT++;render();},1000);}render();}
press($('kRec'),null,()=>{tap(CMD.recDown,CMD.recUp);setRec(!st.rec);});
press($('kMenu'),null,()=>{if(st.about){st.about=false;render();return;}st.menu=!st.menu;st.confirm=false;st.msg=null;render();});
press($('kConn'),null,onConnectKey);

// ---------- Slide switches: drag the thumb or tap ----------
const UNIT=$('unit');
function slider(sw,onChange){
 const TRAVEL=26; let x0=0,start=0,moved=false,dragging=false;
 const isRight=()=>sw.getAttribute('aria-checked')==='true';
 const set=right=>{if(right!==isRight())Sound.play('slide');sw.setAttribute('aria-checked',right);sw.style.removeProperty('--x');onChange(right);};
 sw.addEventListener('pointerdown',e=>{if(e.button)return;sw.setPointerCapture(e.pointerId);dragging=true;moved=false;x0=e.clientX;start=isRight()?TRAVEL:0;sw.classList.add('drag');});
 sw.addEventListener('pointermove',e=>{if(!dragging)return;const dx=(e.clientX-x0)/(parseFloat(UNIT.style.zoom)||1);if(Math.abs(dx)>3)moved=true;if(moved)sw.style.setProperty('--x',Math.max(0,Math.min(TRAVEL,start+dx))+'px');});
 const end=()=>{if(!dragging)return;dragging=false;sw.classList.remove('drag');
  if(moved){const x=parseFloat(sw.style.getPropertyValue('--x'))||0;set(x>TRAVEL/2);}else set(!isRight());
  try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}};
 sw.addEventListener('pointerup',end);sw.addEventListener('pointercancel',end);
 sw.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();set(!isRight());}if(e.key==='ArrowLeft'){e.preventDefault();set(false);}if(e.key==='ArrowRight'){e.preventDefault();set(true);}});
}
slider($('swLock'),free=>{$('swLock').setAttribute('aria-label',free?'Keys unlocked':'Keys locked');st.locked=!free;st.msg=null;render();});
slider($('swZF'),focus=>{st.focus=focus;$('swZF').setAttribute('aria-label',focus?'T/W control manual focus':'T/W control zoom');flash(focus?'T/W NOW FOCUS · CAMERA IN MF':'T/W NOW ZOOM');});

// ---------- Keyboard (desktop) ----------
const KEYS={' ':'kShoot','1':'single','2':'timer','3':'bulb','4':'lapse','s':'kSet','=':'kPlus','+':'kPlus','-':'kMinus','Backspace':'kClear','f':'kAF','r':'kRec','t':'kT','w':'kW','c':'kC1','m':'kMenu'};
const target=k=>{const id=KEYS[k];return id?($(id)||R.querySelector(`[data-mode="${id}"]`)):null;};
document.addEventListener('keydown',e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.classList.contains('sw2'))return;const el=target(e.key);if(!el)return;e.preventDefault();el._down&&el._down();});
document.addEventListener('keyup',e=>{const el=target(e.key);if(el&&el._up){e.preventDefault();el._up();}});
addEventListener('blur',()=>{if(st.af){st.af=false;send(CMD.focusUp).catch(()=>{});render();}});

// ---------- iOS ignores user-scalable=no, so block its pinch gesture (CSS in styles.css handles the rest) ----------
const noDefault=e=>{if(e.cancelable)e.preventDefault();};
document.addEventListener('gesturestart',noDefault);document.addEventListener('gesturechange',noDefault);

// ---------- Fit: the whole remote stays on screen; it scales down proportionally, never up ----------
function fit(){UNIT.style.zoom='';const r=UNIT.getBoundingClientRect(),cw=R.clientWidth-8;
 const z=Math.min(1,cw/r.width,(innerHeight-24)/r.height);UNIT.style.zoom=z<.999?z.toFixed(3):'';}
addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);fit();

// ---------- Start ----------
render();
rememberedCamera().then(d=>{if(d){Cam.known=d;render();}});
