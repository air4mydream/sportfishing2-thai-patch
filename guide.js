"use strict";
const watch=document.querySelector('#watch'), movie=document.querySelector('video');
watch.onclick=()=>{watch.hidden=true; movie.hidden=false; movie.play().catch(()=>{movie.controls=true})};
(()=>{
const $=s=>document.querySelector(s), pad=$('#pad'),keys=$('#keys')
const rows=[
['เริ่มเกม','1','A Start','กดที่หน้าไตเติลเพื่อเริ่มเล่น หรือกดยืนยันตัวเลือก'],
['เลือก','Ctrl','X','ใช้ Ctrl ซ้าย หรือ X บนจอยเพื่อเลื่อนตัวเลือกและดูวิธีเล่นที่หน้าไตเติล'],
['ยกคัน','Z','LT LS','กด Z หรือ LT หรือดึงก้านซ้ายลง เมื่อปลาฮุบเหยื่อให้ยกคันขึ้น'],
['สาวรอก','X','RT RS','ปล่อยปุ่มยกคันก่อน แล้วกด X บนแป้นพิมพ์ กด RT หรือหมุนก้านขวาทิศใดก็ได้'],
['ทดสอบสั่น','','Y','กด Y ที่หน้าไตเติลเพื่อทดสอบแรงสั่นของจอย'],
['แถบเวลา','T','←','สลับการแสดงเวลา เวลายังนับต่อ เมื่อหยุดเวลาด้วยสูตร แถบจะซ่อนอยู่'],
['ฟิลเตอร์','V','B','กดซ้ำเพื่อวน ปิด → บาง → กลาง → เข้ม → CRT B → ปิด'],
['เริ่มใหม่','R','LS RS','กด R บนแป้นพิมพ์ค้าง หรือกดก้านทั้งสองลงพร้อมกันค้าง 1.5 วินาที'],
['เมนู','Tab','','เปิดเมนูอีมูเลเตอร์'],
['ออก','Esc','','กลับไปหน้าเลือกเวอร์ชัน'],
['สายไม่ขาด','J','LB','กดเพื่อป้องกันสายขาดและปลาหลุด กดอีกครั้งเพื่อปิด ยังต้องสาวรอกเอง'],
['หยุดเวลา','K','RB','กดเพื่อหยุดเวลาและซ่อนแถบ กดอีกครั้งให้เดินต่อ หากต้องการเห็นแถบ กด T หรือ D-Pad ซ้าย'],
['ปลาถัดไป','I','↑','เลือกปลาเป้าหมายตัวถัดไปก่อนยืนยันเหยื่อ ตอนตั้งชื่อใช้สลับชุดอักษรไทย'],
['ปลาก่อนหน้า','U','↓','เลื่อนย้อนกลับในรายชื่อปลาเป้าหมายก่อนยืนยันเหยื่อ'],
['สุ่มตามเดิม','O','Back','กด Back หรือ Select เพื่อยกเลิกปลาเป้าหมาย ปลาที่กำลังติดเบ็ดจะไม่เปลี่ยนชนิด']]
const tabs=$('#actions'), map={},col=['#87eda2','#ff8681','#84caff','#ffd881']
function key(el,n,x,y,w,h,c=false){
 let id=el===pad?2:1,idx=rows.findIndex(r=>r[id].split(' ').includes(n)&&n)
 let tag=idx<0?'':('data-p="'+idx+'" role="button" tabindex="0" aria-label="'+n+' '+rows[idx][0]+'"')
 let stick=n==='LS'||n==='RS'
 el.insertAdjacentHTML('beforeend','<g transform="translate('+x+' '+y+')" '+tag+'><g class="'+(stick?'stick':'cap')+'"><rect class="key" width="'+w+'" height="'+h+'" x="'+(-w/2)+'" y="'+(-h/2)+'" rx="'+(c?h/2:5)+'" '+(idx<0?'style="opacity:.45"':'')+'/><text style="font-size:'+(n.length>3?10:13)+'px;color:white;fill:'+(el===pad&&['A','B','X','Y'].includes(n)?col['ABXY'.indexOf(n)]:'#edf7ff')+'">'+n+'</text></g></g>')
 if(idx>=0)map[id+n]=el.lastElementChild
}
const labels={LT:'L2',RT:'R2',LB:'L1',RB:'R1',LS:'ก้านซ้าย',RS:'ก้านขวา',A:'×',B:'○',X:'□',Y:'△',Back:'Select'}
let xbox=false,activeRow=2
const binds={LT:'L2',RT:'R2',LB:'L1',RB:'R1',LS:'left',RS:'right',A:'cross',B:'circle',X:'square',Y:'triangle',Start:'start',Back:'select','↑':'dir0','↓':'dir2','←':'dir3'}
for(const [n,id] of Object.entries(binds)){
 const el=$('#pad-'+id)
 map['2'+n]=el
 el.dataset.p=rows.findIndex(r=>r[2].split(' ').includes(n))
 if('ABXY'.includes(n)&&n.length===1){
 const c=el.querySelector('circle')
 el.querySelector('.tap').insertAdjacentHTML('beforeend','<text class="xletter" x="'+c.getAttribute('cx')+'" y="'+(Number(c.getAttribute('cy'))-1)+'" style="font-size:30px;fill:'+col['ABXY'.indexOf(n)]+'!important">'+n+'</text>')
 }
}
$('#togglekeys').onclick=()=>{
 xbox=!xbox;pad.classList.toggle('xbox',xbox)
 $('#togglekeys').textContent=xbox?'แสดงปุ่ม PlayStation':'แสดงปุ่ม XInput'
 $('#padtitle').textContent=xbox?'จอย XInput':'จอย PlayStation'
 for(let n of ['LT','RT','LB','RB','Back'])(n==='Back'?pad.querySelector('text[x="320"]'):map['2'+n].querySelector('text')).textContent=(xbox?n:labels[n]).toUpperCase()
 show(activeRow)
}
;['Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12','~ 1 2 3 4 5 6 7 8 9 0 - + ⌫','Tab Q W E R T Y U I O P [ ]','Caps A S D F G H J K L : Enter','Shift Z X C V B N M , . / Shift','Ctrl Win Alt Space Alt Fn Menu'].forEach((row,i)=>{
let arr=row.split(' '),weights=arr.map(n=>({Space:6,Tab:1.6,Caps:1.8,Enter:1.8,Shift:1.95,Ctrl:1.6}[n]||1)),x=4;arr.forEach((n,j)=>{let w=432*weights[j]/weights.reduce((a,b)=>a+b);key(keys,n,x+w/2,29+i*37+(i?8:0),w-3,32);x+=w})})
let tr=[...document.querySelectorAll('#controls tbody tr,#cheats tbody tr')]
let timers=[]
const demo=$('#autoDemo')
function stopDemo(){timers.forEach(clearTimeout);timers=[];demo.textContent='▶︎ ดูสาธิตยกคันและสาวรอก'}
demo.onclick=()=>{
 if(timers.length){stopDemo();show(2);return}
 demo.textContent='หยุดสาธิต'
 function release(){document.querySelectorAll('.rig .on').forEach(el=>el.classList.remove('on','wind','pull','down'));$('#hint').textContent='ปล่อยปุ่มยกคัน แล้วเตรียมเก็บสาย';$('#gamekey').textContent='ปล่อย LT หรือคืนก้านซ้าย';$('#boardkey').textContent='ปล่อย Z'}
 show(2,true)
 for(let t of [0,5200]){timers.push(setTimeout(release,t+1850),setTimeout(()=>show(3,true),t+2650))}
 timers.push(setTimeout(()=>show(2,true),5200),setTimeout(stopDemo,10400))
}
function show(i,auto=false){
 if(!auto)stopDemo()

 activeRow=i; const [label,k,g,msg]=rows[i]
 document.querySelectorAll('.rig [data-p]').forEach(el=>el.classList.remove('on','pull','wind','down'))
 for(let id of ['1'+k,...g.split(' ').map(n=>'2'+n)])if(map[id])map[id].classList.add('on',id==='2LS'&&i===2?'pull':id==='2RS'&&i===3?'wind':'down')
 $('#gamekey').textContent=i===7?'กด LS + RS พร้อมกัน':i===2?'LT หรือดึงก้านซ้ายลง':i===3?'RT หรือหมุนก้านขวา':g?g.replace(' ',' หรือ '):'ใช้แป้นพิมพ์'
 if(!xbox&&g){$('#gamekey').textContent=i===7?'กด L3 + R3 พร้อมกัน':i===2?'L2 หรือดึงก้านซ้ายลง':i===3?'R2 หรือหมุนก้านขวา':g.split(' ').map(n=>labels[n]||n).join(' หรือ ')}
 $('#boardkey').textContent=k==='Ctrl'?'Ctrl ซ้าย':k||'ใช้จอยเท่านั้น'
 let detail=msg
 if(!xbox)detail=msg.replace(/LT|RT|LB|RB/g,v=>labels[v]).replace('X บนจอย','□ บนจอย').replace('กด Y','กด △').replace('Back หรือ Select','Select')
 $('#hint').innerHTML='<b>'+label+'</b>　'+detail
 ;[...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 tr.forEach((t,j)=>t.classList.toggle('mark',j===(i===13?12:i===14?13:i)))
}
rows.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>show(i);tabs.append(b)})
tr.forEach((el,i)=>{el.dataset.row=i;el.onclick=()=>{show(i===13?14:i);$('#trainer').scrollIntoView({block:'center'})}})
document.querySelectorAll('.rig [data-p]').forEach(el=>{el.onclick=()=>show(+el.dataset.p);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.onclick()}}})
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey||$('#sf').hidden||e.repeat||$('#trainer').getBoundingClientRect().bottom<0||$('#trainer').getBoundingClientRect().top>innerHeight)return;let k=e.code==='ControlLeft'?'Ctrl':e.code==='Escape'?'Esc':e.code.replace(/^(Key|Digit)/,'');if(map['1'+k]&&k!=='Tab')show(+map['1'+k].dataset.p)})
$('#trycheat').onclick=()=>{show(11);$('#trainer').scrollIntoView({block:'center'})};show(2)
})()
;(()=>{
const packages={"play": {"name": "SF2_Portable.zip", "bytes": 52948323, "sha256": "7743bba59bcbc3f3fece54149a9f13958ca4a5f14865f0b1f3dd7e72ba98667a", "chunks": ["files/7743bba59bcb/00.part", "files/7743bba59bcb/01.part", "files/7743bba59bcb/02.part", "files/7743bba59bcb/03.part", "files/7743bba59bcb/04.part", "files/7743bba59bcb/05.part", "files/7743bba59bcb/06.part", "files/7743bba59bcb/07.part", "files/7743bba59bcb/08.part", "files/7743bba59bcb/09.part"]}, "source": {"name": "SF2_Source.zip", "bytes": 70221055, "sha256": "a2966aaecf0048e00de98cfb3990fd34899ef54a111bc57aaeffa5a11b7c2465", "chunks": ["files/a2966aaecf00/00.part", "files/a2966aaecf00/01.part", "files/a2966aaecf00/02.part", "files/a2966aaecf00/03.part", "files/a2966aaecf00/04.part", "files/a2966aaecf00/05.part", "files/a2966aaecf00/06.part", "files/a2966aaecf00/07.part", "files/a2966aaecf00/08.part", "files/a2966aaecf00/09.part", "files/a2966aaecf00/10.part", "files/a2966aaecf00/11.part", "files/a2966aaecf00/12.part"]}};
async function getPart(path){
 for(let attempt=0;attempt<3;attempt++){
  try{
   const resp=await fetch(path,{cache:attempt?'reload':'default'});
   if(!resp.ok)throw Error(resp.status);
   return await resp.arrayBuffer()
  }catch(err){
   if(attempt===2)throw err;
   await new Promise(r=>setTimeout(r,900*(attempt+1)))
  }
 }
}
for(const btn of document.querySelectorAll('[data-package]')){
 const pkg=packages[btn.dataset.package],status=btn.parentNode.querySelector('[role=status]')
 const label=btn.textContent
 btn.addEventListener('click',async()=>{
  btn.disabled=true;let total=0;const chunks=[]
  try{
   status.textContent='กำลังดาวน์โหลด…'
   for(const path of pkg.chunks){
    const data=await getPart(path)
    total+=data.byteLength;chunks.push(data)
    btn.textContent='ดาวน์โหลด '+Math.floor(total*100/pkg.bytes)+'%'
   }
   if(total!==pkg.bytes)throw Error('Incomplete')
   status.textContent='กำลังตรวจสอบไฟล์…'
   const blob=new Blob(chunks,{type:'application/zip'})
   const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))
   if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==pkg.sha256)throw Error('Checksum')
   const a=document.createElement('a')
   a.download=pkg.name;a.href=URL.createObjectURL(blob);a.textContent='บันทึก '+pkg.name
   status.textContent='ตรวจสอบผ่านแล้ว · ';status.append(a)
   a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);if(a.isConnected)status.textContent='ตรวจสอบไฟล์ผ่านแล้ว'},300000)
  }catch(e){status.textContent='ดาวน์โหลดหรือตรวจสอบไม่สำเร็จ กรุณาลองอีกครั้ง';console.warn(e)}
  finally{btn.textContent=label;btn.disabled=false}
 })
}
})();
