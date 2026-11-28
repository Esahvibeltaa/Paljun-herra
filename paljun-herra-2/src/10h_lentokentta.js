/* Paljun Herra 2 – Kenttä 3: Rovaniemen lentokenttä.
   Osiot: terminaali (lähtöhalli, kahvila: Lapin vanhus opettaa tuoppikoukun) → matkatavarahalli (matalat hihnat,
   karuselli estää kulun lattiaa pitkin) → lajittelutorni (nousu hihnoja pitkin ~310 px, kamera nousee, laukkukourut)
   → portti M1 ja koneen käytävä (kansi korkealla) → Mersumiehen kone. Viholliset: Mersumiehen henkivartijat ja dieselsällit.
   Tasohyppely: 10a_alustat (L.plats, L.walls). */

// ---- Henkivartija: musta puku, valkoinen paita, solmio, aurinkolasit, nappikuuloke ----
function genVartija(){LY={};const sk='#e2b090',sd='#c08a6a',su='#1a1a22',sud='#101016';
 sBody(su,sud,sk,sd,12);L('torso');P(11,21,4,6,'#f0f0f0');P(12,22,2,8,'#101014');P(10,21,1,7,'#2a2a34');P(15,21,1,7,'#2a2a34');P(16,23,1,1,'#c8c8d0');
 sLegs(su,sud,'#0a0a0e','#2a2a2a');
 sFace(sk,sd);P(8,12,10,2,'#0a0a10');P(9,12,2,1,'#3a4a6a');P(14,12,2,1,'#3a4a6a');P(11,17,4,1,'#7a4a40');P(12,14,2,2,sd);
 P(8,6,10,4,'#2a1a10');P(8,9,1,2,'#2a1a10');P(17,9,1,2,'#2a1a10');P(18,13,1,2,'#2a2a2a');P(18,15,1,4,'#c8c8d0');return sk}
SP.va=buildSpr(genVartija);
KT.va={sp:'va',hp:52,spd:30,dm:1.15,sc:1.06};
EAI.va={combo:.4,block:.32,back:.25,react:.22};
GRAB.kinds.push('va');

// ---- Kentän mitat (maailman x) ja hihnatasot ----
const LKX={kahvila:690,halli:780,torni:1540,torniR:1836,len:2520,portti:1700};
const LK_TOWER={x0:1552,xm:1680,gap:16,x1:1828,rise:28,n:11,away:[5,9],v:28};
const LK_PLATS=(()=>{const P=[{x0:880,x1:1010,h:28,z:4,v:30,col:'#4a5a7a'},{x0:1030,x1:1160,h:56,z:4,v:-30,col:'#5a4a6a'},{x0:1180,x1:1320,h:28,z:4,v:30,col:'#4a6a5a'}];
 const T=LK_TOWER,cols=['#4a5a7a','#5a4a6a','#4a6a5a'];for(let i=1;i<=T.n;i++){const odd=i%2,dir=(odd?1:-1)*(T.away.includes(i)?-1:1);// kuljettaa kohti rakoa, paitsi away-tasot
  P.push({x0:odd?T.x0:T.xm+T.gap,x1:odd?T.xm:T.x1,h:T.rise*i,z:4,v:dir*T.v,col:cols[i%3]})}
 P.push({x0:T.xm+T.gap,x1:LKX.len,h:T.rise*(T.n+1),z:4,zr:[4,26],v:0,col:'#3a3e4a',deck:1});// koneen käytävä (portti M1)
 return P})();
const LK_TI=i=>2+i,LK_BRIDGE=LK_PLATS.length-1;// tornin taso i → indeksi, käytävän indeksi
const LK_CHUTE={xs:[1610,1770],every:2.8,h:400};
const LK_BAGS={every:4.5,at:[0,2]};// matkatavarahallin hihnat, joille laukkuja tulee
const LK_TALK=[['vh','Lapin vanhus: Taas tavataan, poika. Lentokentän kahvi on kuin Mersumiehen sielu: kitkerää ja ylihinnoiteltua.'],['p','Esa: Mitä sä täällä teet?'],
 ['vh','Lapin vanhus: Odotan lentoa, joka ei koskaan lähde. Ja sinua.'],['vh','Lapin vanhus: Kun horjahdat, älä pysähdy. Horjahdus on puolikas lyönti. Tee siitä kokonainen.'],
 ['vh','Lapin vanhus: Kuin tuopin nosto: ensin alas, sitten ylös. Kippis.']];
const LKL={n:3,of:3,fin:1,noW:1,name:'Rovaniemen lentokenttä',hud:'LENTOKENTTÄ',len:LKX.len,plats:LK_PLATS,camY:{off:40,max:300},
 walls:()=>[{x0:1035,x1:1155,top:44},{x0:LKX.torniR,x1:LKX.len+50,top:320},...(lkQ().taught?[]:[{x0:LKX.halli-8,x1:LKX.halli+8,top:999}])],
 waves:[{x:220,list:['va','hm']},{x:470,list:['va','tk','va']},{x:900,list:['va','hm','tk']},{x:1180,list:['va','va','hm'],at:[1,0,null]},
  {x:1560,cam:1520,minH:100,list:['va','va'],at:[LK_TI(5),LK_TI(6)]},{x:1560,cam:1520,minH:224,list:['va','tk','va'],at:[LK_TI(9),LK_TI(10),LK_TI(9)]},
  {x:1900,minH:330,list:['va','va','hm'],at:[LK_BRIDGE,LK_BRIDGE,LK_BRIDGE]},{x:2240,minH:330,list:['va','va','tk','va'],at:[LK_BRIDGE,LK_BRIDGE,LK_BRIDGE,LK_BRIDGE]}],
 bins:[[150,30,'c'],[600,12,'v'],[960,34,'c'],[1400,20,'v']],
 msg:['Kenttä 3: Rovaniemen lentokenttä','Mersumiehen kone lähtee pian!'],say:['a','Aapeli: Lentokenttä! Mersumies lähtee lomalle.'],
 done:['Portti M1 on auki.','Mersumiehen kone käynnistää moottorit...','Napauta: jatka.'],
 bg:lkBg,onDraw:lkDraw,onStep:lkStep,onSort:lkSort,onFg:lkFg,onTap:lkTap,gate:()=>lkQ().taught};
function startLento(){saveSet('lento');SKILL.dodge=true;SKILL.tuoppi=false;LV.length=1;LV.push(LKL);startMJ()}

/* Kahvilan vanhus ja kentän tila (nollautuu uudella yrityksellä, kun kello alkaa alusta) */
function lkQ(){if(!M.lkQ||M.ck<(M.lkCk||0)){M.lkQ={talk:-1,t:0,taught:0,pu:0};M.bags=[];M.chT=0;M.bgT=0}M.lkCk=M.ck;return M.lkQ}
function lkNear(){return Math.abs(M.e.x-LKX.kahvila)<26&&M.e.base===0}
function lkUse(){const Q=lkQ();if(Q.taught||Q.talk>=0)return false;Q.talk=0;Q.t=0;M.e.vx=M.e.vz=0;msgL=['Esa istahtaa vanhuksen pöytään...'];return true}
function lkTap(wx,wy){if(Math.abs(wx-LKX.kahvila)<26&&wy>50&&wy<112&&M.e.base===0){M.e.x+=Math.sign(LKX.kahvila-M.e.x)*Math.max(0,Math.abs(LKX.kahvila-M.e.x)-12);return lkUse()}return false}
function lkStep(dt){const Q=lkQ(),e=M.e;
 const u=keysNow().u;if(u&&!Q.pu&&lkNear()&&!M.lock)lkUse();Q.pu=u;
 if(Q.talk>=0)talkRun(Q,LK_TALK,dt,{x:LKX.kahvila+10,z:2,sc:.9},()=>{Q.taught=1;SKILL.tuoppi=true;skillJingle('TUOPPIKOUKKU')});
 // laukkuja matkatavarahallin hihnoille ja tornin kouruista
 M.bgT=(M.bgT||0)+dt;if(M.bgT>LK_BAGS.every&&Math.abs(e.x-1100)<420){M.bgT=0;for(const i of LK_BAGS.at){const p=LK_PLATS[i];bagSpawn(p.v>0?p.x0+4:p.x1-4,p.h,p)}}
 M.chT=(M.chT||0)+dt;if(M.chT>LK_CHUTE.every&&e.x>LKX.torni&&e.x<LKX.torniR&&e.base<LK_PLATS[LK_BRIDGE].h){M.chT=0;const x=pick(LK_CHUTE.xs);bagSpawn(x,LK_CHUTE.h,null);M.chuteFx={x,t:0}}
 if(M.chuteFx){M.chuteFx.t+=dt;if(M.chuteFx.t>.5)M.chuteFx=null}}
function lkSort(Ls,T){for(const b of (M.bags||[]))Ls.push([b.z-.05,()=>bagDraw(b,T)])}
function lkHints(){const Q=lkQ();if(Q.taught||Q.talk>=0||M.ph!=='play'||!lkNear()||Math.sin(performance.now()/160)<-.3)return;tapTag('PUHU',LKX.kahvila)}

// ---- Tausta: ulkonäkymä lasiseinän takana (kaukaa lähelle), sisätilat osioittain ----
/* Matkustajakone sivulta välimuistiin: runko, ikkunarivi (valaistu), ohjaamo, siipi ja moottori, pyrstö tunnuksineen.
   Lentoyhtiöt keksittyjä. s = mittakaava (kaukana pienempi), dir = nokan suunta (1 = oikealle). */
const LIVERY={napa:{body:'#e8ecf4',belly:'#c8ccd8',stripe:'#2a5ab8',tail:'#2a5ab8',name:'NAPA AIR'},poro:{body:'#eceae4',belly:'#cfcac0',stripe:'#b83a2a',tail:'#b83a2a',name:'POROLENTO'},
 mersu:{body:'#2a2c34',belly:'#1a1c22',stripe:'#c0c4cc',tail:'#c0c4cc',name:'MERSU AIR'}};
const PLANEC={};
function planeImg(lv){if(PLANEC[lv])return PLANEC[lv];const L0=LIVERY[lv],w=150,h=46,cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;const x=cv.getContext('2d');x.setTransform(2,0,0,2,0,0);const gs=g;g=x;
 try{g.fillStyle=L0.tail;g.beginPath();g.moveTo(8,22);g.lineTo(2,4);g.lineTo(12,4);g.lineTo(30,22);g.fill();// pyrstö
  g.fillStyle=L0.body;g.beginPath();g.moveTo(10,22);g.lineTo(128,22);g.quadraticCurveTo(146,24,146,30);g.quadraticCurveTo(144,36,128,36);g.lineTo(18,36);g.quadraticCurveTo(8,32,10,22);g.fill();
  R(L0.belly,18,32,110,4);R(L0.stripe,16,28,118,1.6);for(let k=0;k<20;k++)R('#ffe8a0',30+k*4.6,25,2,2);R('#1a2a44',134,25,6,3);// ikkunat, ohjaamo
  g.fillStyle=L0.belly;g.beginPath();g.moveTo(56,33);g.lineTo(84,33);g.lineTo(70,44);g.lineTo(62,44);g.fill();R('#9aa0b0',66,36,16,6);R('#5a606a',80,37,3,4);// siipi ja moottori
  R('#2a2a30',40,36,2,7);R('#2a2a30',118,36,2,7);ell(41,44,2.2,2,'#111');ell(119,44,2.2,2,'#111');// telineet
  g.save();g.font='bold 5px monospace';g.fillStyle=L0.stripe;g.fillText(L0.name,40,26);g.restore()}finally{g=gs}return PLANEC[lv]={cv,w,h}}
function planeDraw(lv,x,y,s,dir){const k=planeImg(lv);g.save();g.translate(x,y);if(dir<0)g.scale(-1,1);g.drawImage(k.cv,-k.w*s/2,-k.h*s,k.w*s,k.h*s);g.restore()}
/* Kerrokset: p = vaakavieritys, vp = pystyvieritys (vpar) */
const LKL_L={tower:{p:.12,vp:.15},runway:{p:.3,vp:.35},apron:{p:.5,vp:.55},people:{p:.85,vp:.9}};
const LK_RUN={y:70,len:2400,cyc:46};// kiitotie (taso y), nousevan koneen kierto (s)
function lkSky(){g.fillStyle=mkLg(10,104,[[0,'#04061a'],[1,'#1a2250']]);g.fillRect(0,0,W,H);for(let i=0;i<60;i++)R(i%5?'#c8ccf0':'#fff',(i*53)%W,8+(i*29)%64,1,1)}
function lkFarTile(){R('#121a3a',0,78,480,30);for(let i=0;i<40;i++){const x=i*12+hsh(i+800)*6,h=6+hsh(i+810)*9;g.fillStyle='#0c1428';g.beginPath();g.moveTo(x,84);g.lineTo(x+4,84-h);g.lineTo(x+8,84);g.fill()}}
function lkOutside(T){const c=M.cam,ty=LKL_L.tower,rw=LKL_L.runway,ap=LKL_L.apron;
 vpar(0,()=>{cutLayer('lkSky',lkSky);auroraSky('lk',T,0,W,18,9,6,47,2,17,.35,.45)});
 vpar(.12,()=>{plxDraw('lkFar',.08,480,lkFarTile);
  const tx=260-c*ty.p;if(tx>-40&&tx<W+40){R('#1a2038',tx-3,46,6,38);R('#24304e',tx-10,38,20,9);R('#ffd88a',tx-8,40,16,4);R('#1a2038',tx-11,36,22,2);ell(tx,34,1.6,1.6,Math.sin(T*3)>0?'#ff4040':'#5a1a1a');
   const a=T*1.6;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,240,180,.12)';g.beginPath();g.moveTo(tx,41);g.lineTo(tx+Math.cos(a)*90,41+Math.sin(a)*8-6);g.lineTo(tx+Math.cos(a)*90,41+Math.sin(a)*8+6);g.fill();g.restore()}});// lennonjohtotorni ja majakka
 vpar(rw.vp,()=>{const y=LK_RUN.y;R('#20243a',0,y-3,W,7);R('#2a2e44',0,y-3,W,1);const o=-((c*rw.p)%24+24)%24;for(let x=o;x<W;x+=24){R('#ffd25a',x,y-3,1.4,1);R('#ffd25a',x+8,y+3,1.4,1);R('#d8dce8',x+12,y,6,.6)}
  const ph=(T*7)%1;for(let k=0;k<6;k++){const rx=((LK_RUN.len*.1-c*rw.p+k*14)%W+W)%W;if(Math.abs(k/6-ph)<.08)glow(rx,y,6,'220,230,255',.6)}// lähestymisvalojen "jänis"
  const u=(T%LK_RUN.cyc)/LK_RUN.cyc,px=W+80-u*(W+260),alt=u>.55?(u-.55)*120:0;if(u<.9)planeDraw('napa',px,y-alt+1,.32,-1)});// nouseva kone (kulkee kiitotietä pitkin kamerasta riippumatta)
 vpar(ap.vp,()=>{const by=90;R('#2a2e3c',0,by-8,W,12);R('#3a3e4e',0,by-8,W,1);
  [[180,'poro'],[520,'napa'],[900,'poro'],[1250,'napa']].forEach(([wx,lv],i)=>{const x=wx-c*ap.p;if(x<-80||x>W+80)return;planeDraw(lv,x,by,.62,i%2?1:-1);ell(x+(i%2?-36:36),by-25,1.6,1.6,Math.sin(T*4+i)>.3?'#ff3a3a':'#4a1a1a');
   R('#5a5e6a',x+(i%2?16:-44),by-22,30,6);R('#3a3e4a',x+(i%2?42:-18),by-16,4,16)});// pysäköidyt koneet ja matkustajasillat
  const tu=(T*18)%(W+140)-70;R('#d8a030',tu,by-4,8,4);for(let k=1;k<4;k++){R('#4a4e5a',tu-k*10,by-3,8,3);R(BAG.cols[k],tu-k*10+1,by-6,5,3)}ell(tu+7,by-4,1,1,Math.sin(T*6)>0?'#ffa030':'#5a3a10');// matkatavaravaunut
  const gx=130-((c*ap.p)%W);for(const xx of [gx,gx+W]){if(xx<-10||xx>W+10)continue;R('#e8a030',xx-1.5,by-9,3,6);R('#2a2a30',xx-1,by-3,2,3);const s=Math.sin(T*3);[[-1,s],[1,-s]].forEach(([d,k])=>{g.strokeStyle='#ff8a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(xx+d*1.5,by-8);g.lineTo(xx+d*(4+k*2),by-12-k*2);g.stroke()})}// kenttätyöntekijä ohjauskepeillä
  for(let i=0;i<4;i++){const mx=((i*200+60-c*ap.p)%800+800)%800-100;if(mx<-20||mx>W+20)continue;R('#3a3e48',mx-1,by-40,2,32);R('#5a5e6a',mx-4,by-42,8,2);glow(mx,by-41,14,'255,230,170',.22)}// valomastot
  g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<30;i++){const sx=(i*41+T*(8+i%3*3))%W,sy=(i*23+T*(18+i%4*5))%90+14;g.fillRect(sx,sy,.8,.8)}})}// lumisade ulkona

// ---- Sisätilat ----
const LK_FLOOR=[{a:-400,b:LKX.halli,c1:'#4a4e5e',c2:'#6a7080'},{a:LKX.halli,b:LKX.torni,c1:'#2e3238',c2:'#3e434a'},{a:LKX.torni,b:LKX.len+400,c1:'#34363c',c2:'#44474e'}];
const LK_PORTAL=[{x:LKX.halli,st:'teras',name:'MATKATAVARAT',glow:'200,210,255'},{x:LKX.torni,st:'teras',name:'LAJITTELU – HENKILÖKUNTA',glow:'255,190,110'}];
PSTY.teras={p:'#4a4e5a',h:'#7a7e8a',d:'#2a2e38'};
const LK_DEP=[['MH001 PATTAYA','BOARDING','#9fe8a0'],['NA212 HELSINKI','22:40','#c8ccd8'],['PL018 IVALO','PERUTTU','#ff8a8a'],['NA077 OULU','23:15','#c8ccd8']];
/* Terminaali: katto ja ristikot (näkyvät, kun kamera nousee), lasiseinä karmeineen ja heijastuksineen, lähtötaulu vaijereissa,
   penkkirivit, kahvila (tiski, kahvinkeitin höyryineen, valikkotaulu), juliste; taustalla kävelevät matkustajat */
function lkTerminal(xa,xb,c,T){R('#14161e',xa,-420,xb-xa,438);for(let y=-400;y<16;y+=40){R('#1e2230',xa,y,xb-xa,2)}
 R('#2a2e3a',xa,14,xb-xa,6);R('#3a3e4a',xa,14,xb-xa,1.5);
 for(let x=Math.floor((c-40)/40)*40;x<c+W+40;x+=40){const sx=x-c;if(sx<xa-4||sx>xb+4)continue;R('#2a2e3a',sx-2,20,4,76);R('#4a4e5a',sx-2,20,1.2,76)}
 R('#2a2e3a',xa,58,xb-xa,2);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(140,170,230,.05)';g.fillRect(xa,20,xb-xa,76);
 for(let k=0;k<6;k++){const rx=((k*97-c*.9)%420+420)%420-50;g.fillStyle='rgba(200,220,255,.05)';g.beginPath();g.moveTo(rx,20);g.lineTo(rx+14,20);g.lineTo(rx-12,96);g.lineTo(rx-26,96);g.fill()}g.restore();// lasin heijastukset
 R('#3a3e4a',xa,97,xb-xa,7);R('#4a4e5a',xa,97,xb-xa,1.5);// matala sokkeliseinä
 // taustalla kävelevät matkustajat laukkuineen (p .85)
 vpar(LKL_L.people.vp,()=>{for(let i=0;i<6;i++){const sp=14+hsh(i+900)*12,dir=i%2?1:-1,span=900,wx=((i*170+dir*T*sp)%span+span)%span-60,x=wx-c*LKL_L.people.p;if(x<-20||x>W+20)continue;const st=Math.sin(T*sp*.5+i)*1.5;
  g.fillStyle='rgba(16,18,30,.85)';ell(x,82,2.6,2.8,'rgba(16,18,30,.85)');g.fillRect(x-2.5,84,5,9);g.fillRect(x-2+st*.5,93,1.6,6);g.fillRect(x+.5-st*.5,93,1.6,6);g.fillRect(x+dir*5-2,90,5,6);R('rgba(16,18,30,.85)',x+dir*3,89,dir*2,1)}});
 // lähtötaulu kattoon vaijereilla
 const dx=300-c;if(dx>-70&&dx<W+70){R('#5a5e6a',dx-26,0,1,24);R('#5a5e6a',dx+26,0,1,24);R('#0e1016',dx-34,24,68,26);R('#3a3e48',dx-34,24,68,1.5);g.save();g.font='bold 4px monospace';g.fillStyle='#ffd25a';g.fillText('LÄHDÖT',dx-31,29);
  LK_DEP.forEach(([a,b2,col],i)=>{const fl=(Math.floor(T*.5)+i)%7===0;g.fillStyle=fl?'#5a5e6a':col;g.fillText(fl?'▓▓▓▓▓▓▓▓▓':a,dx-31,35+i*5);g.fillText(b2,dx+10,35+i*5)});g.restore()}
 // penkkirivit
 [[110,6],[420,5]].forEach(([wx,n])=>{const x=wx-c;if(x<-80||x>W+20)return;for(let k=0;k<n;k++){R('#2a4a8a',x+k*11,92,9,5);R('#3a5aa0',x+k*11,88,9,4);R('#1e2230',x+k*11+1,97,1.5,7);R('#1e2230',x+k*11+6.5,97,1.5,7)}})
 // juliste
 const px=200-c;if(px>-30&&px<W+30){R('#c8282c',px-12,30,24,32);R('#f4f0e8',px-10,32,20,14);R('#2a2a30',px-12,62,24,2);g.save();g.font='bold 4px monospace';g.textAlign='center';g.fillStyle='#fff';g.fillText('NAPAPIIRI',px,52);g.fillText('66°33′',px,57);g.restore();ell(px,39,4,4,'#c8282c');R('#f4f0e8',px-1,37,2,2)}
 // kahvila: tiski, kahvinkeitin, valikkotaulu
 const kx=LKX.kahvila-c;if(kx>-90&&kx<W+90){R('#5a3a22',kx-60,78,48,26);R('#7a5030',kx-60,78,48,3);R('#2a2a30',kx-52,64,14,14);R('#c8c8d0',kx-50,66,10,3);ell(kx-45,73,2,2,'#ff4a4a');
  for(let s=0;s<3;s++){const u=(T*.5+s/3)%1;g.fillStyle=`rgba(230,230,240,${.3*(1-u)})`;g.beginPath();g.arc(kx-45+Math.sin(u*6)*2,62-u*14,1.5+u*3,0,7);g.fill()}
  R('#1a1a22',kx-24,30,46,26);R('#3a3a44',kx-24,30,46,1.5);labelBoard('KAHVILA NAPAPIIRI',kx-1,37,'#ffd27a');g.save();g.font='4px monospace';g.fillStyle='#e8eef8';['KAHVI 4,50','PULLA 3,20','POROLEIPÄ 8,90'].forEach((l,i)=>g.fillText(l,kx-20,45+i*4.5));g.restore()}}
/* Matkatavarahalli: betoniseinä yläikkunoineen (ulkonäkymä näkyy aukoista), taustakarusellit laukkuineen ja vilkkuvalot,
   kattokanavat; lattiassa keltaiset ohjausviivat */
function lkHall(xa,xb,c,T){const wy0=24,wy1=46;R('#262a32',xa,-420,xb-xa,438);R('#262a32',xa,wy1,xb-xa,58);
 for(let x=Math.floor((c-60)/60)*60;x<c+W+60;x+=60){const sx=x-c;R('#262a32',sx,wy0,14,wy1-wy0);R('#30343c',sx+13,wy0,1.5,wy1-wy0)}R('#30343c',xa,wy0-2,xb-xa,2);R('#30343c',xa,wy1,xb-xa,2);
 for(let y=wy1+12;y<96;y+=14)R('rgba(0,0,0,.18)',xa,y,xb-xa,1);R('#3a3e46',xa,12,xb-xa,6);R('#4a4e56',xa,12,xb-xa,1);// kattokanava
 [[860,'1'],[1260,'2'],[1440,'3']].forEach(([wx,n],i)=>{const x=wx-c;if(x<-70||x>W+70)return;R('#2a2e36',x-40,88,80,10);R('#4a4e56',x-40,88,80,1.5);
  for(let k=0;k<6;k++){const u=((T*.12+k/6)%1),bx=x-36+u*72;R(BAG.cols[(k+i)%6],bx,84,6,4)}R('#3a3e48',x-1,58,2,30);R('#1a1a22',x-8,50,16,10);g.save();g.font='bold 7px monospace';g.textAlign='center';g.fillStyle='#ffd25a';g.fillText(n,x,58);g.restore();
  ell(x+12,54,1.8,1.8,Math.sin(T*5+i)>0?'#ffb030':'#5a3a10')});
 labelBoard('MATKATAVARAHALLI',(LKX.halli+120)-c,34,'#ffd25a')}
/* Lajittelutorni: teräsvaipat lattiasta kattoon, ristikkopalkit, taustalla kulkevat hihnat laukkuineen, pyörivät varoitusvalot,
   ylhäällä ikkunat ulos; kourut ylhäällä (luukku aukeaa laukun pudotessa) */
function lkTower(xa,xb,c,T){R('#1a1c24',xa,-460,xb-xa,564);
 for(let y=-440;y<104;y+=56){R('#2a2e38',xa,y,xb-xa,3);for(let x=Math.floor((c-56)/56)*56;x<c+W+56;x+=56){const sx=x-c;g.strokeStyle='#22262e';g.lineWidth=1.4;g.beginPath();g.moveTo(sx,y);g.lineTo(sx+56,y+56);g.moveTo(sx+56,y);g.lineTo(sx,y+56);g.stroke()}}
 for(let k=0;k<5;k++){const y=80-k*72,o=((T*(k%2?20:-20)-c*.2)%40+40)%40;R('#2e323c',xa,y,xb-xa,4);for(let x=xa-40+o;x<xb;x+=40)R(BAG.cols[(k+Math.floor(x/40))%6],x,y-4,6,4)}// taustahihnat
 const top=112-LK_PLATS[LK_BRIDGE].h-70;R('#06081a',xa,top-30,xb-xa,26);for(let x=xa;x<xb;x+=48)R('#2a2e38',x,top-30,4,26);
 for(let k=0;k<3;k++){const ly=40-k*120,lx=LK_TOWER.x1-c+2;if(lx>xa-10&&lx<xb+10){const a=T*4+k;R('#5a1a1a',lx-3,ly,6,4);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,60,40,.18)';g.beginPath();g.moveTo(lx,ly+2);g.lineTo(lx-40,ly+2+Math.sin(a)*20-6);g.lineTo(lx-40,ly+2+Math.sin(a)*20+6);g.fill();g.restore()}}
 for(let i=1;i<=LK_TOWER.n;i+=2){const y=112-LK_TOWER.rise*i+6;labelBoard('TASO '+i,LK_TOWER.x0-c+20,y-34,'#ffd25a')}}
/* Portti M1 ja koneen käytävä: käytävän takaseinä ikkunoineen (takana Mersumiehen kone moottorit hehkuen), kantavat pilarit */
function lkBridge(xa,xb,c,T){const P=LK_PLATS[LK_BRIDGE],fy=112+P.z-P.h,top=fy-64;
 R('#20232c',xa,top,xb-xa,64);R('#2e323c',xa,top,xb-xa,3);
 for(let x=Math.floor((c-50)/50)*50;x<c+W+50;x+=50){const sx=x-c;if(sx+40<xa||sx>xb)continue;R('#0a0c1a',sx+6,top+10,36,24)}
 const jx=2240-c;g.save();g.beginPath();for(let x=Math.floor((c-50)/50)*50;x<c+W+50;x+=50)g.rect(x-c+6,top+10,36,24);g.clip();planeDraw('mersu',jx,top+40,1.05,-1);
  for(let k=0;k<2;k++){const ex=jx-10+k*30;g.save();g.globalCompositeOperation='lighter';ell(ex,top+32,4+Math.sin(T*20+k),2,'rgba(255,150,60,.35)');g.restore()}ell(jx-74,top+12,1.5,1.5,Math.sin(T*5)>0?'#ff3a3a':'#4a1a1a');g.restore();
 for(let x=Math.floor((c-50)/50)*50;x<c+W+50;x+=50){const sx=x-c;R('#3a3e48',sx+2,top+8,4,30);R('#3a3e48',sx+42,top+8,4,30)}
 R('#3a3e48',xa,top+34,xb-xa,4);labelBoard('PORTTI M1',LKX.portti+60-c,top+6,'#ffd25a')}
function lkBg(T){const c=M.cam;lkOutside(T);
 rovaStrip(c,-400,LKX.halli,(xa,xb)=>lkTerminal(Math.max(0,xa),Math.min(W,xb),c,T));
 rovaStrip(c,LKX.halli,LKX.torni,(xa,xb)=>lkHall(Math.max(0,xa),Math.min(W,xb),c,T));
 rovaStrip(c,LKX.torni,LKX.torniR,(xa,xb)=>lkTower(Math.max(0,xa),Math.min(W,xb),c,T));
 rovaStrip(c,LKX.torniR,LKX.len+400,(xa,xb)=>{const P=LK_PLATS[LK_BRIDGE],fy=112+P.z-P.h;R('#1a1c24',Math.max(0,xa),fy+30,Math.min(W,xb)-Math.max(0,xa),112-fy);for(let y=fy+60;y<104;y+=40)R('#22252e',Math.max(0,xa),y,Math.min(W,xb)-Math.max(0,xa),2);lkBridge(Math.max(0,xa),Math.min(W,xb),c,T)});
 spkPortals(c,T,LK_PORTAL);floorBands(c,LK_FLOOR,'lk');
 {const x0=Math.max(0,LKX.halli-c),x1=Math.min(W,LKX.torni-c);if(x1>x0){R('#c8a030',x0,118,x1-x0,1.2);R('#c8a030',x0,146,x1-x0,1.2)}}// ohjausviivat
 {const x0=Math.max(0,-c),x1=Math.min(W,LKX.halli-c);if(x1>x0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const sx=((i*83-c)%W+W)%W;R('rgba(255,255,255,.05)',sx,108+i*9,50,2)}g.restore()}}}// kiiltävä terminaalin lattia

// ---- Lattiakerros ennen hahmoja: hihnat (10a), karusellisaareke, kahvilan pöytä ja vanhus, kourut, käytävän kansi ----
function lkDraw(T){const c=M.cam;
 // karusellisaareke: lattiasta 44 px korkea este koko syvyydeltä, kumilamellit liikkuvat, hihna kantaa ylätason
 {const W0=1035-c,W1=1155-c;if(W1>-10&&W0<W+10){const top=44;R('#2a2e36',W0,152-top,W1-W0,top);R('#3a3e48',W0,152-top,W1-W0,2);g.fillStyle='#343842';g.beginPath();g.moveTo(W0,152-top);g.lineTo(W0+8,112-top);g.lineTo(W1-8,112-top);g.lineTo(W1,152-top);g.fill();
  const o=(T*20)%8;for(let x=W0+10+o;x<W1-10;x+=8)R('#22262e',x,113-top,4,38);for(let k=0;k<4;k++){const u=(T*.15+k/4)%1;R(BAG.cols[k],W0+12+u*(W1-W0-24),116-top+(k%2)*14,7,5)}
  R('#c8a030',W0,152-top+4,W1-W0,1.5);R('#1a1c22',W0,150,W1-W0,2)}}
 platDraw(T);
 // kahvilan pöytä ja Lapin vanhus kahvikupin kanssa
 {const x=LKX.kahvila-c;if(x>-40&&x<W+40){const y=110;R('#5a3a22',x-14,y-14,28,3);R('#3a2414',x-1,y-11,2,11);R('#3a2414',x-7,y-1,14,2);R('#e8e8f0',x+5,y-18,4,4);
  const o=idle(T,4);o.s=.62;o.qL=.45;o.qR=.45;o.blink=Math.sin(T*.7)>.6;o.aR=-1.2;o.eR=-1.3;drawChar(SP.vh,x+12,y-2,o);R('#4a3424',x+6,y-12,12,3);R('#3a2414',x+15,y-9,2,9)}}
 // kourut tornin katossa: luukku aukeaa, kun laukku putoaa
 for(const cx of LK_CHUTE.xs){const x=cx-c,y=112-LK_CHUTE.h+4;if(x<-20||x>W+20)continue;R('#3a3e48',x-9,y-60,18,58);R('#4a4e58',x-9,y-60,3,58);const op=M.chuteFx&&M.chuteFx.x===cx?1-M.chuteFx.t*2:0;R('#2a2e38',x-9,y-2,18,3);if(op>0){R('#0a0a10',x-7,y-2,14,3);R('#2a2e38',x-9-op*6,y,4,6)}}
 // koneen käytävän kansi: ripalevy, kaide (tukevat tolpat), kantavat pilarit lattiaan asti
 {const P=LK_PLATS[LK_BRIDGE],x0=Math.max(-4,P.x0-c),x1=Math.min(W+4,P.x1-c);if(x1>x0){const yb=112+P.zr[0]-P.h,yf=112+P.zr[1]-P.h;R('#3a3e4a',x0,yb,x1-x0,yf-yb);for(let x=x0-((c)%6);x<x1;x+=6)R('rgba(0,0,0,.18)',x,yb,1,yf-yb);R('#4a4e5a',x0,yb,x1-x0,1);R('#2a2e38',x0,yf,x1-x0,6);R('#1e2028',x0,yf+6,x1-x0,2);
  for(let x=Math.ceil((P.x0+40)/120)*120;x<P.x1;x+=120){const sx=x-c;if(sx<-10||sx>W+10)continue;R('#2a2e38',sx-4,yf+8,8,P.h-30);R('#3a3e48',sx-4,yf+8,2,P.h-30)}}}}
/* Etuala: tornissa etummaiset ristikkopalkit, muualla kattokannattimet (vierivät nopeammin) */
function lkFg(T){const c=M.cam;if(c+W>LKX.torni&&c<LKX.torniR){g.strokeStyle='rgba(10,10,16,.35)';g.lineWidth=3;for(let x=Math.floor(c*1.2/90)*90;x<c*1.2+W+90;x+=90){const sx=x-c*1.2;g.beginPath();g.moveTo(sx,-200);g.lineTo(sx+60,40);g.stroke()}}
 lkHints()}

// ---- Loppunäytös: livahdus ruumaan → kone nousee, Pera vilkuttaa → herätys Pattayalla ----
/* Yhteinen yötaivas ja asemataso paneelissa (CP), y0 = kiitotien taso */
function lkCutApron(y0){const X=CP.x,Y=CP.y;g.fillStyle=mkLg(Y,y0,[[0,'#04061a'],[1,'#1e2656']]);g.fillRect(X,Y,CP.w,y0-Y);for(let i=0;i<40;i++)R('#c8ccf0',X+(i*61)%CP.w,Y+(i*23)%50,1,1);
 R('#20243a',X,y0,CP.w,CP.y+CP.h-y0);R('#2a2e44',X,y0,CP.w,1.5);for(let x=X;x<X+CP.w;x+=18)R('#ffd25a',x,y0+3,1.5,1)}
function lkCutRuuma(T,t){lkCutApron(96);const jx=150;planeDraw('mersu',jx,100,1.25,-1);
 R('#ffd88a',jx+20,80,16,12);R('#3a3e48',jx+20,92,16,2);g.save();g.translate(jx+28,96);g.rotate(.5);R('#4a4e5a',-2,0,4,14);g.restore();// valaistu ruumaluukku ja ramppi
 [[SP.e[S2.outfit],jx+30,0],[SP.a,jx+48,1],[SP.k,jx+62,2],[SP.w,jx+76,3]].forEach(([sp,x,i])=>{const u=Math.max(0,Math.min(1,t*.25-i*.25)),o=walk(T,T+i,i);o.s=.55;o.flip=true;o.prof=1;o.tint='rgba(10,10,20,.6)';if(u<1)drawChar(sp,x-u*14,108-u*12,o)})}
/* Pera: pipo pyöreällä tupsulla, vihreä toppatakki (Teslan väri) */
function genPera(){LY={};const sk='#ecb898',sd='#cc967a',jk='#2a8a3e',jd='#1d6a2c';sBody(jk,jd,sk,sd,12);L('torso');P(12,21,2,13,'#c8c8d0');P(7,21,12,2,'#3a3a44');
 sLegs('#2a2e3a','#1e2230','#1a1a1a','#3a3a3a');sFace(sk,sd);P(9,12,2,1,'#1a1a2a');P(14,12,2,1,'#1a1a2a');P(12,14,2,2,sd);P(11,17,4,1,'#8a4a40');
 P(7,6,12,5,'#2a2a38');P(8,4,10,2,'#2a2a38');P(7,10,12,1,'#4a4a5a');P(11,1,4,3,'#e8e8f0');P(12,0,2,1,'#e8e8f0');return sk}
SP.pera=buildSpr(genPera);
function lkCutNousu(T,t){lkCutApron(96);const u=Math.min(1,t/7),px=CP.x+CP.w+40-u*(CP.w+80),alt=u>.45?(u-.45)*110:0;planeDraw('mersu',px,98-alt,.6,-1);
 g.save();g.globalCompositeOperation='lighter';ell(px+26,92-alt,6,2,'rgba(255,150,60,.35)');g.restore();
 const tx=CP.x+60;g.save();g.translate(tx,114);g.scale(.55,.55);teslaCar(T,0,true);g.restore();
 const o=idle(T,1);o.s=.5;o.prof=1;o.aR=-2.6+Math.sin(T*8)*.4;o.eR=-.3;drawChar(SP.pera,tx+30,114,o)}// Pera vilkuttaa Teslan vieressä
function lkCutPattaya(T,t){const X=CP.x,Y=CP.y;R('#0a0806',X,Y,CP.w,CP.h);const op=Math.max(0,Math.min(1,(t-3)/3));
 g.fillStyle=mkLg(Y,Y+CP.h,[[0,`rgba(255,170,80,${op})`],[1,`rgba(255,110,60,${op})`]]);g.fillRect(X+CP.w-110,Y+16,90,70);R('#3a2a1e',X+CP.w-114,Y+12,98,4);R('#3a2a1e',X+CP.w-114,Y+12,4,74);R('#3a2a1e',X+CP.w-20,Y+12,4,74);// luukun kehys
 if(op>0){ell(X+CP.w-40,Y+34,9,9,`rgba(255,230,140,${op})`);const col=`rgba(40,20,10,${op})`;g.strokeStyle=col;g.lineCap='round';
  for(let i=0;i<3;i++){const bx=X+CP.w-96+i*30,by=Y+86,tx=bx+6-i*3,ty=Y+46+i*4,sw=Math.sin(T*1.2+i)*1.5;g.lineWidth=2.2;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo(bx+2,(by+ty)/2,tx,ty);g.stroke();// runko
   g.lineWidth=1.4;for(let k=0;k<6;k++){const a=-2.8+k*1.0+sw*.05,len=11+(k%2)*3;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+Math.cos(a)*len*.6,ty+Math.sin(a)*len*.6-4,tx+Math.cos(a)*len,ty+Math.sin(a)*len+3);g.stroke()}}g.lineCap='butt'}// palmut tuulessa ja aurinko luukusta
 R('#2a2018',X,Y+86,CP.w,24);for(let i=0;i<6;i++)R('#3a2a1e',X+20+i*42,Y+66,30,20);// ruuman laatikot
 [[SP.e[S2.outfit],X+80],[SP.a,X+110],[SP.k,X+140],[SP.w,X+170]].forEach(([sp,x],i)=>{const o=idle(T,i);o.s=.6;o.prof=1;o.blink=t<4;o.tilt=-.2+Math.sin(T+i)*.05;drawChar(sp,x,Y+104,o)})}
const LENTO_LOPPU_CUT=[
 {draw:lkCutRuuma,music:'d2',lines:[['','Mersumiehen kone rullaa jo kohti kiitotietä. Ruuman luukku on vielä auki.'],['Aapeli','Nyt tai ei koskaan!'],['Esa','Kaikki sisään. Hiljaa.'],['Kermis','Mä en oo koskaan ollu hiljaa.'],['Hempukka','Nyt olet.']]},
 {draw:lkCutNousu,music:'d2',lines:[['Pera','(vilkuttaa) Euroopan nopein Tesla-kuski ei mahdu ruumaan. Mutta Tesla on nopeampi kuin Mersun kone.'],['','Mersu Air nousee yötaivaalle. Kohti etelää.']]},
 {draw:lkCutPattaya,music:'vt',lines:[['','Ruuma. Kylmä. Pimeä. Monta tuntia myöhemmin...'],['Esa','Miks täällä on näin kuuma?'],['Aapeli','Pattaya. Me ollaan Thaimaassa.'],['Kermis','Rock.']]}];
