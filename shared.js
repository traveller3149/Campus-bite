/* CampusBite · LPU — shared data + helpers (used by index.html and vendor.html).
   Orders, menu prices, sold-out flags and rush settings live in localStorage so both sites stay in sync. */
const $=s=>document.querySelector(s);
const ESC=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LV={low:{n:'Low Rush',m:6,c:8},normal:{n:'Normal',m:10,c:6},busy:{n:'Busy',m:15,c:4},heavy:{n:'Heavy Rush',m:25,c:2}};
// item: [name, price, isNonVeg, startsSoldOut]
const ST=[
{id:'VR',e:'🥞',g:'linear-gradient(135deg,#e8590c,#f6a04d)',n:'Vrindavan South Indian',c:2,d:'Pure Veg',pv:1,cat:['meals','snacks'],lv:'normal',it:[['Crispy Masala Dosa',75],['Steamed Idli + Vada',55],['Onion Tomato Uttapam',80],['Madras Filter Coffee',30]]},
{id:'FB',e:'🌯',g:'linear-gradient(135deg,#2f9e44,#8ce99a)',n:'Fusion Bowl & Wraps',c:5,d:'Veg & Non-Veg',pv:0,cat:['meals'],lv:'busy',it:[['Peri-Peri Paneer Roll',95],['Smoky Chicken Tikka Wrap',120,1],['Schezwan Hakka Noodle Bowl',110],['Classic Cold Coffee',60]]},
{id:'CJ',e:'☕',g:'linear-gradient(135deg,#a8651f,#e0a96d)',n:'Chai & Samosa Junction',c:1,d:'Pure Veg',pv:1,cat:['snacks'],lv:'low',it:[['Adrak Elaichi Chai',20],['Punjabi Samosa Chaat',45],['Cheese Veg Masala Maggi',55],['Toasted Bun Maska',30,0,1]]},
{id:'PT',e:'🫓',g:'linear-gradient(135deg,#c92a2a,#ff8787)',n:'Punjabi Tandoor Express',c:7,d:'Pure Veg',pv:1,cat:['meals'],lv:'busy',it:[['Rajma Chawal Meal Box',90],['2 Aloo Tandoori Parathas + Curd',85],['Amritsari Chole Kulche',95],['Punjabi Sweet Lassi',45]]}];
const DR=[['Block 34 · CSE & Engineering',18,25],['Central Library Main Steps',15,20],['Boys Hostel BH-1 Gate',22,30],['Girls Hostel GH-2 Gate',22,30],['Uni-Mall Plaza Seating',12,18],['Block 14 · Management & Law',20,28]];
const STEP={pickup:['Received','Preparing','Ready at Counter','Collected'],delivery:['Received','Preparing','Out for Delivery','Delivered']};
const VERB={pickup:['Start preparing','Mark ready','Mark collected'],delivery:['Start preparing','Send out for delivery','Mark delivered']};

const SK='campusbite-shared-v2';
const freshSH=()=>{const v={};ST.forEach(s=>v[s.id]={paused:0,lv:s.lv,it:s.it.map(i=>({p:i[1],out:i[3]||0}))});return{v,orders:[],rev:[],cnt:{VR:105,FB:47,CJ:40,PT:71},n:0}};
let SH=freshSH();
/* pull(): reload shared data from storage; returns which orders are new / changed since the last pull */
function pull(){const old={};SH.orders.forEach(o=>old[o.id]=o.status+'|'+o.x);
 try{const x=JSON.parse(localStorage.getItem(SK));if(x)SH=Object.assign(freshSH(),x)}catch(e){}
 return{neu:SH.orders.filter(o=>!(o.id in old)),chg:SH.orders.filter(o=>o.id in old&&old[o.id]!=o.status+'|'+o.x)}}
const push=()=>{try{localStorage.setItem(SK,JSON.stringify(SH))}catch(e){}};
const onSync=fn=>addEventListener('storage',e=>{if(e.key==SK)fn(pull())});
pull();

const sv=id=>SH.v[id],stl=id=>ST.find(s=>s.id==id),prep=s=>LV[sv(s.id).lv].m,cur=(s,i)=>sv(s).it[i];
const fmt=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
const active=o=>!o.x&&o.status<3;
function toast(m){const d=document.createElement('div');d.textContent=m;$('#toast').append(d);setTimeout(()=>d.remove(),4000)}
function openDlg(k,h,o){const d=$('#dlg');d.dataset.k=k;d.dataset.o=o||'';d.innerHTML=h;d.showModal()}
function advance(o){if(!active(o))return;o.status++;toast(o.tok+' is '+STEP[o.mode][o.status])}
/* 6 pickup windows of 10 min; capacity depends on the stall's crowd level */
function slots(s){const L=LV[sv(s.id).lv],b=Math.ceil((Date.now()+L.m*6e4)/6e5)*6e5;
 return[...Array(6)].map((_,k)=>{const t=b+k*6e5,l=fmt(t)+'–'+fmt(t+6e5),u=SH.orders.filter(o=>o.s==s.id&&o.mode=='pickup'&&o.slot==l&&!o.x).length;return{l,left:Math.max(0,L.c-u)}})}

/* Photos, sample ratings and "Popular" tags (sample data for the demo) */
const IMG={VR:['dosa','idli-vada','uttapam','filter-coffee'],FB:['paneer-roll','chicken-wrap','hakka-noodles','cold-coffee'],CJ:['chai','samosa-chaat','cheese-maggi','bun-maska'],PT:['rajma-chawal','aloo-paratha','chole-kulche','sweet-lassi']};
const BAN={VR:0,FB:1,CJ:0,PT:2};            // which dish photo is used as the stall banner
const RT={VR:['4.6','1.2k'],FB:['4.3','860'],CJ:['4.5','2.1k'],PT:['4.4','940']};
const POP={VR:[0],FB:[1],CJ:[0,1],PT:[2]};  // item indexes tagged Popular
const img=(s,i)=>'images/'+IMG[s][i]+'.jpg';
