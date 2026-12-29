// Shared calculations and original browser-only tools.
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export const normalizeAngle=n=>((n%360)+360)%360;
export function angleValue(a,b,mode="small"){
  const cw=normalizeAngle(b-a);return mode==="clockwise"?cw:Math.min(cw,360-cw);
}
export function screenDimensions(diagonal,unit,ratioW,ratioH,pxW=0,pxH=0){
  if(![diagonal,ratioW,ratioH].every(n=>Number.isFinite(n)&&n>0)||!["in","cm"].includes(unit))return null;
  const inches=unit==="cm"?diagonal/2.54:diagonal,len=Math.hypot(ratioW,ratioH),w=inches*ratioW/len,h=inches*ratioH/len;
  const resolution=Number.isInteger(pxW)&&Number.isInteger(pxH)&&pxW>0&&pxH>0;
  const ppi=resolution?Math.hypot(pxW,pxH)/inches:null;
  return {w,h,wcm:w*2.54,hcm:h*2.54,area:w*h,areacm:w*h*6.4516,ppi,pitch:ppi?25.4/ppi:null,
    mismatch:resolution&&Math.abs((pxW/pxH)/(ratioW/ratioH)-1)>0.02};
}
export function gridCell(x,y,w,h,cols=12,rows=8){
  if(x<0||y<0||x>=w||y>=h||w<=0||h<=0)return -1;
  return Math.floor(y/h*rows)*cols+Math.floor(x/w*cols);
}
const $=id=>document.getElementById(id);
function canvasMetrics(canvas,rotated=false){
  const r=canvas.getBoundingClientRect(),width=rotated?r.height:r.width,height=rotated?r.width:r.height;
  if(width<1||height<1)return null;
  const dpr=window.devicePixelRatio||1,cw=Math.round(width*dpr),ch=Math.round(height*dpr);
  if(canvas.width!==cw)canvas.width=cw;if(canvas.height!==ch)canvas.height=ch;
  const ctx=canvas.getContext("2d");ctx.setTransform(cw/width,0,0,ch/height,0,0);
  return {ctx,width,height};
}
function pointerXY(canvas,e,rotated=false){
  const r=canvas.getBoundingClientRect();
  return rotated?{x:e.clientY-r.top,y:r.right-e.clientX}:{x:e.clientX-r.left,y:e.clientY-r.top};
}
function workspaceControls(onChange,allowRotate=false){
  const panel=$("lab-workspace"),full=$("lab-fullscreen"),rotate=$("lab-rotate");let expanded=false,rotated=false,portrait=false;
  const update=()=>{full.textContent=document.fullscreenElement===panel||expanded?"Exit full screen":"Full screen";if(rotate){rotate.textContent=rotated?"Exit rotation":"Rotate 90°";rotate.setAttribute("aria-pressed",String(rotated));}onChange();};
  function setRotated(v){rotated=v;panel.classList.toggle("lab-rotated",v);document.body.style.overflow=v?"hidden":"";if(v){portrait=innerHeight>innerWidth;panel.scrollTop=0;}update();}
  async function exitFull(){if(document.fullscreenElement===panel)await document.exitFullscreen();if(expanded){expanded=false;panel.classList.remove("lab-expanded");document.body.style.overflow="";}update();}
  full.addEventListener("click",async()=>{if(rotated)setRotated(false);if(expanded||document.fullscreenElement===panel){await exitFull();return;}try{if(!panel.requestFullscreen)throw Error();await panel.requestFullscreen();}catch{expanded=true;panel.classList.add("lab-expanded");document.body.style.overflow="hidden";}update();});
  if(allowRotate&&rotate)rotate.addEventListener("click",async()=>{if(rotated){setRotated(false);return;}await exitFull();setRotated(true);});
  document.addEventListener("fullscreenchange",update);document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(rotated)setRotated(false);else if(expanded)exitFull();}});
  window.addEventListener("resize",()=>{if(rotated&&(innerHeight>innerWidth)!==portrait)setRotated(false);else update();});
  return ()=>rotated;
}
function initProtractor(){
  const canvas=$("angle-canvas");let a=0,b=60,mode="small",center={x:.5,y:.5},radius=100,w=0,h=0,active=null,photo=null,photoUrl=null,rotated=()=>false;
  const unit=Math.PI/180,point=(deg,r)=>({x:center.x*w+Math.cos(deg*unit)*r,y:center.y*h+Math.sin(deg*unit)*r});
  const type=v=>v<.05?"Zero angle":Math.abs(v-90)<.05?"Right angle":Math.abs(v-180)<.05?"Straight angle":v<90?"Acute angle":v<180?"Obtuse angle":"Reflex angle";
  const fmt=n=>Number(n.toFixed(1)).toString(),val=()=>angleValue(a,b,mode);
  function updateReadout(){
    $("angle-value").textContent=fmt(val())+"°";$("angle-type").textContent=type(val());
    for(const [id,n] of [["ray-a",a],["ray-b",b],["angle-set",val()]])if(document.activeElement!==$(id))$(id).value=fmt(n);
  }
  function draw(){
    const m=canvasMetrics(canvas,rotated());if(!m)return;const {ctx,width,height}=m;w=width;h=height;
    radius=Math.max(42,Math.min(w,h)*.36);center.x=clamp(center.x,14/w,1-14/w);center.y=clamp(center.y,14/h,1-14/h);
    ctx.fillStyle="#f8f6ea";ctx.fillRect(0,0,w,h);
    if(photo){const scale=Math.min(w/photo.naturalWidth,h/photo.naturalHeight);ctx.globalAlpha=Number($("angle-opacity").value)/100;ctx.drawImage(photo,(w-photo.naturalWidth*scale)/2,(h-photo.naturalHeight*scale)/2,photo.naturalWidth*scale,photo.naturalHeight*scale);ctx.globalAlpha=1;}
    const x=center.x*w,y=center.y*h;
    ctx.fillStyle="rgba(255,255,255,.55)";ctx.strokeStyle="#294052";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();ctx.stroke();
    const cw=normalizeAngle(b-a),backward=mode==="small"&&cw>180;
    ctx.fillStyle="rgba(22,126,180,.20)";ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,radius*.61,a*unit,(backward?a-(360-cw):a+cw)*unit,backward);ctx.closePath();ctx.fill();
    for(let d=0;d<360;d++){
      if(d%5!==0&&radius<110)continue;
      const major=d%30===0,len=major?16:d%10===0?10:d%5===0?7:4;
      const p=point(d,radius),q=point(d,radius-len);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="#324a58";ctx.lineWidth=major?1.5:1;ctx.stroke();
      if(major){const l=point(d,radius-25);ctx.fillStyle="#203649";ctx.font="600 11px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(String(d),l.x,l.y);}
    }
    for(const [deg,color,label] of [[a,"#1769a8","A"],[b,"#c66a14","B"]]){
      const p=point(deg,radius*.91);ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(p.x,p.y);ctx.stroke();ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,13,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.font="700 13px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(label,p.x,p.y);
    }
    ctx.fillStyle="#263f53";ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();updateReadout();
  }
  const adjust=(n)=>normalizeAngle($("angle-snap").checked?Math.round(n):Math.round(n*10)/10);
  canvas.addEventListener("pointerdown",e=>{if(e.button!==0)return;e.preventDefault();const p=pointerXY(canvas,e,rotated()),x=center.x*w,y=center.y*h,pa=point(a,radius*.91),pb=point(b,radius*.91);
    const distance=q=>Math.hypot(p.x-q.x,p.y-q.y);
    if(Math.hypot(p.x-x,p.y-y)<23)active={id:e.pointerId,which:"center"};
    else active={id:e.pointerId,which:distance(pa)<distance(pb)?"a":"b"};
    canvas.setPointerCapture(e.pointerId);if(active.which!=="center"){const n=adjust(Math.atan2(p.y-y,p.x-x)/unit);if(active.which==="a")a=n;else b=n;draw();}
  });
  canvas.addEventListener("pointermove",e=>{if(active?.id!==e.pointerId)return;const p=pointerXY(canvas,e,rotated());
    if(active.which==="center"){center={x:clamp(p.x/w,0,1),y:clamp(p.y/h,0,1)};}else{const n=adjust(Math.atan2(p.y-center.y*h,p.x-center.x*w)/unit);if(active.which==="a")a=n;else b=n;}draw();});
  for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,e=>{if(active?.id===e.pointerId)active=null;});
  canvas.addEventListener("keydown",e=>{const step=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;if(!step)return;e.preventDefault();if(e.shiftKey)a=normalizeAngle(a+step);else b=normalizeAngle(b+step);draw();});
  function setMode(next){mode=next;$("angle-small").setAttribute("aria-pressed",String(mode==="small"));$("angle-full").setAttribute("aria-pressed",String(mode==="clockwise"));$("angle-set").max=mode==="small"?"180":"359.9";draw();}
  $("angle-small").addEventListener("click",()=>setMode("small"));$("angle-full").addEventListener("click",()=>setMode("clockwise"));
  for(const [id,ray] of [["ray-a","a"],["ray-b","b"]])$(id).addEventListener("change",()=>{const v=Number($(id).value);if($(id).value===""||!Number.isFinite(v)||v<0||v>=360){$(id).value=fmt(ray==="a"?a:b);return;}if(ray==="a")a=adjust(v);else b=adjust(v);draw();});
  $("angle-apply").addEventListener("click",()=>{const n=Number($("angle-set").value),max=mode==="small"?180:359.9;if($("angle-set").value===""||!Number.isFinite(n)||n<0||n>max){$("angle-message").textContent="Enter a valid angle from 0 to "+max+"°.";return;}b=adjust(a+n);draw();$("angle-message").textContent="Angle set.";});
  $("angle-reset").addEventListener("click",()=>{a=0;b=60;center={x:.5,y:.5};setMode("small");$("angle-message").textContent="Angle reset.";});
  function removePhoto(){photo=null;if(photoUrl)URL.revokeObjectURL(photoUrl);photoUrl=null;$("angle-image").value="";draw();}
  $("angle-remove").addEventListener("click",removePhoto);$("angle-opacity").addEventListener("input",draw);
  $("angle-image").addEventListener("change",()=>{const file=$("angle-image").files[0];if(!file)return;if(!file.type.startsWith("image/")||file.size>30*1024*1024){$("angle-message").textContent="Select a browser-supported image smaller than 30 MB.";return;}
    if(photoUrl)URL.revokeObjectURL(photoUrl);const url=URL.createObjectURL(file);photoUrl=url;const img=new Image();img.onload=()=>{if(photoUrl!==url)return;if(img.naturalWidth*img.naturalHeight>50000000){removePhoto();$("angle-message").textContent="This image is too large to display safely.";return;}photo=img;draw();$("angle-message").textContent="Photo loaded locally.";};img.onerror=()=>{$("angle-message").textContent="This image format could not be opened.";};img.src=url;
  });
  rotated=workspaceControls(draw,true);new ResizeObserver(draw).observe(canvas);draw();
}
function initScreen(){
  let latest=null;const form=$("screen-form"),get=id=>Number($(id).value),fmt=(v,d=2)=>Number(v.toFixed(d)).toLocaleString("en-US",{maximumFractionDigits:d});
  function update(){
    const diag=get("screen-diagonal"),unit=$("screen-unit").value,ratio=$("screen-ratio").value,pw=get("screen-px-w"),ph=get("screen-px-h");
    const resPresent=($("screen-px-w").value!==""||$("screen-px-h").value!==""),resValid=Number.isInteger(pw)&&Number.isInteger(ph)&&pw>0&&ph>0&&pw<=32768&&ph<=32768;
    $("custom-ratio").hidden=ratio!=="custom";let [rw,rh]=ratio==="custom"?[get("ratio-width"),get("ratio-height")]:ratio==="resolution"?[pw,ph]:ratio.split(":").map(Number);
    const valid=diag>=.1&&diag<=500&&rw>0&&rh>0&&rw<=32768&&rh<=32768&&(ratio!=="resolution"||resValid);
    latest=valid?screenDimensions(diag,unit,rw,rh,resValid?pw:0,resValid?ph:0):null;
    $("screen-warning").textContent=!latest?"Enter a valid diagonal and aspect ratio.":resPresent&&!resValid?"Enter both whole-number pixel dimensions, or clear them.":latest.mismatch?"Aspect ratio and resolution differ. Pixel pitch assumes the resolution fits the display.":"";
    $("screen-copy").disabled=!latest;
    const empty=["result-width","result-height","result-area","result-ppi","result-width-cm","result-height-cm","result-area-cm","result-pitch"];
    if(!latest){for(const id of empty)$(id).textContent="—";return;}
    const d=latest;
    $("result-width").textContent=fmt(d.w)+" in";$("result-width-cm").textContent=fmt(d.wcm)+" cm";
    $("result-height").textContent=fmt(d.h)+" in";$("result-height-cm").textContent=fmt(d.hcm)+" cm";
    $("result-area").textContent=fmt(d.area)+" in²";$("result-area-cm").textContent=fmt(d.areacm)+" cm²";
    $("result-ppi").textContent=d.ppi?fmt(d.ppi)+" PPI":"—";$("result-pitch").textContent=d.pitch?fmt(d.pitch,3)+" mm pixel pitch":"Add resolution to calculate";
    $("diagram-diagonal").textContent=fmt(diag)+(unit==="in"?"″":" cm");
    const box=$("screen-preview").parentElement.getBoundingClientRect(),r=rw/rh,width=Math.min(box.width-32,(box.height-32)*r);
    $("screen-preview").style.width=Math.max(20,width)+"px";$("screen-preview").style.height=Math.max(20,width/r)+"px";$("screen-preview").style.aspectRatio=rw+"/"+rh;
  }
  form.addEventListener("input",update);form.addEventListener("change",update);form.addEventListener("submit",e=>e.preventDefault());
  for(const b of document.querySelectorAll("[data-diagonal]"))b.addEventListener("click",()=>{$("screen-unit").value="in";$("screen-diagonal").value=b.dataset.diagonal;update();});
  for(const b of document.querySelectorAll("[data-res]"))b.addEventListener("click",()=>{const [w,h]=b.dataset.res.split(",");$("screen-px-w").value=w;$("screen-px-h").value=h;update();});
  $("clear-res").addEventListener("click",()=>{$("screen-px-w").value="";$("screen-px-h").value="";update();});
  $("screen-copy").addEventListener("click",async()=>{if(!latest)return;const d=latest,txt=[`Width: ${fmt(d.w)} in / ${fmt(d.wcm)} cm`,`Height: ${fmt(d.h)} in / ${fmt(d.hcm)} cm`,`Area: ${fmt(d.area)} in²`,d.ppi?`Pixel density: ${fmt(d.ppi)} PPI`:""].filter(Boolean).join("\n");try{await navigator.clipboard.writeText(txt);$("screen-message").textContent="Dimensions copied.";}catch{$("screen-message").textContent="Copy unavailable. Select the displayed values instead.";}});new ResizeObserver(update).observe($("screen-preview").parentElement);update();
}
function initTouch(){
  const canvas=$("touch-canvas"),cols=12,rows=8,total=cols*rows,history=new Set(),points=new Map();let mode="touch",count=0,peak=0,w=0,h=0,last="";
  function readout(){const n=history.size;$("touch-coverage").textContent=Math.round(n/total*100)+"%";$("touch-cells").textContent=n+" of "+total+" cells";$("touch-active").textContent=String(points.size);$("touch-peak").textContent=String(peak);$("touch-count").textContent=String(count);$("touch-last").textContent=last||"No input received";$("touch-overlay").hidden=count>0;}
  function draw(){const m=canvasMetrics(canvas);if(!m)return;const {ctx,width,height}=m;w=width;h=height;const cw=w/cols,ch=h/rows;ctx.fillStyle="#10263e";ctx.fillRect(0,0,w,h);
    for(let i=0;i<total;i++){ctx.fillStyle=history.has(i)?"#1b987b":(i%2?"#1a3551":"#213e5c");ctx.fillRect(i%cols*cw+1,Math.floor(i/cols)*ch+1,Math.max(0,cw-2),Math.max(0,ch-2));}
    for(const [id,p] of points){ctx.fillStyle="#ffd163";ctx.beginPath();ctx.arc(p.x*w,p.y*h,13,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#ffffff";ctx.lineWidth=2;ctx.stroke();ctx.fillStyle="#10263e";ctx.font="700 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(String(p.label),p.x*w,p.y*h);}
    readout();
  }
  const accept=e=>mode==="touch"?e.pointerType==="touch":e.pointerType!=="touch";
  function record(e){const p=pointerXY(canvas,e),cell=gridCell(p.x,p.y,w,h,cols,rows);if(cell>=0)history.add(cell);const prior=points.get(e.pointerId);if(prior)points.set(e.pointerId,{...prior,x:clamp(p.x/w,0,1),y:clamp(p.y/h,0,1)});last=(mode==="touch"?"Touch":"Preview")+" · "+Math.round(p.x)+", "+Math.round(p.y);}
  canvas.addEventListener("pointerdown",e=>{if(!accept(e)){if(mode==="touch")$("touch-status").textContent="No touch event detected. Choose Mouse / pen preview to test with a mouse.";return;}e.preventDefault();canvas.setPointerCapture(e.pointerId);count++;points.set(e.pointerId,{x:0,y:0,label:count});record(e);peak=Math.max(peak,points.size);draw();});
  canvas.addEventListener("pointermove",e=>{if(!points.has(e.pointerId))return;const events=e.getCoalescedEvents?.()||[];for(const p of events)record(p);record(e);draw();});
  function finish(e){if(!points.has(e.pointerId))return;if(e.type==="pointerup")record(e);points.delete(e.pointerId);draw();}
  for(const n of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(n,finish);
  function reset(){history.clear();points.clear();count=peak=0;last="";draw();}
  function setMode(next){mode=next;$("touch-count-label").textContent=mode==="touch"?"Touch starts":"Preview starts";$("touch-only").setAttribute("aria-pressed",String(mode==="touch"));$("touch-preview").setAttribute("aria-pressed",String(mode==="preview"));$("touch-status").textContent=mode==="touch"?"Touch the grid and drag across it. Use multiple fingers to check simultaneous inputs.":"Preview mode: press and drag with a mouse or pen. Results do not test physical touch response.";reset();}
  $("touch-only").addEventListener("click",()=>setMode("touch"));$("touch-preview").addEventListener("click",()=>setMode("preview"));$("touch-reset").addEventListener("click",reset);
  workspaceControls(draw);new ResizeObserver(draw).observe(canvas);window.addEventListener("blur",()=>{points.clear();draw();});draw();
}
if(typeof document!=="undefined"){
  const page=document.querySelector(".lab-page");if(page?.dataset.tool==="protractor")initProtractor();else if(page?.dataset.tool==="screen")initScreen();else if(page?.dataset.tool==="touch")initTouch();
}
