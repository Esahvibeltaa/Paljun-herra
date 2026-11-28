/* Paljun Herra 2 – Hihnatasot (monikerroksiset alustat mätkintäkentissä, L.plats).
   Taso: {x0, x1, h (korkeus lattiasta), z (syvyyskaista), zr (valinnainen syvyysväli leveälle kannelle), v (kuljetusnopeus px/s, + = oikealle)}.
   Seinä (L.walls): {x0, x1, top}: estää kulun, jos jalat ovat alempana kuin top.
   - Yksisuuntaiset: alta hypätään läpi, päälle laskeudutaan. Tasolla kuljetaan yhdellä syvyyskaistalla (tasohyppely).
   - Reunan yli kävelevä tai lyöty putoaa lähimmälle alemmalle tasolle tai lattialle.
   - Pudotusvahinko korkeuden mukaan (FALL): enintään FALL.free px ilmainen, sitä korkeammalta vahinko kasvaa (katto FALL.max).
   - Viholliset ja liittolaiset pysyvät tasonsa rajoissa; liittolaiset hyppäävät Esan perään (PLAT_ALLY).
   - Laukut kulkevat hihnoilla, putoavat reunoilta ja satuttavat alla olevia; lyönti pudottaa laukun. */
const FALL={free:60,per:.32,max:30};
const PLAT_ALLY={delay:.7,hop:110};
const BAG={hit:6,drop:8,w:9,h:7,max:14,g:420,cols:['#c8282c','#2a6ad8','#d8a030','#3ab85a','#a85ad8','#3a3a44']};
const PLATZ0=4;// lattialle pudonneiden laukkujen syvyys
const platFree=f=>!['climb','held','grab'].includes(f.st);
/* Ylin taso, jonka päällä x on ja joka on korkeintaan korkeudella H */
function platBelow(x,H){let b=null;for(const p of M.L.plats)if(x>=p.x0&&x<=p.x1&&p.h<=H+.5&&(!b||p.h>b.h))b=p;return b}
/* Vihollinen tai liittolainen tasolle (aallon at-indeksi): tulee tason Esasta kauemmasta päästä */
function platPlace(f,i){const p=M.L.plats[i],e=M.e,far=Math.abs(e.x-p.x0)>Math.abs(e.x-p.x1)?p.x0+10:p.x1-10;f.plat=p;f.base=p.h;f.y=0;f.z=p.z;f.x=far;f.inS=1}
function platLand(f,p,H){f.base=p?p.h:0;f.plat=p;f.y=Math.max(0,H-f.base)}
function platStep(dt){const P=M.L.plats,e=M.e,WL=typeof M.L.walls==='function'?M.L.walls():M.L.walls;// seinät voivat riippua tilasta (esim. portti auki)
 for(const f of M.ents){if(f.gone||!platFree(f))continue;f.base=f.base||0;const H=f.base+f.y;
  // laskeutuminen havaitaan seuraavassa askeleessa: pudotusvahinko korkeuden mukaan
  if(f.inAir&&f.y===0&&f.vy<=0&&!['fly'].includes(f.st)){f.inAir=0;const drop=(f.topH||H)-f.base;if(drop>FALL.free&&!f.dead){const d=Math.min(FALL.max,(drop-FALL.free)*FALL.per);
   if(['down','ko'].includes(f.st)){f.hp=Math.max(0,f.hp-d);if(f.hp<=0)mjDamage({team:'x',x:f.x-(f.face||1),face:f.face||1,dm:1/.85,cmb:0},f,{d:1,n:'pudotus',h:'mid',kd:1})}// maassa makaava: vain vahinko
   else mjDamage({team:'x',x:f.x-(f.face||1),face:f.face||1,dm:1/.85,cmb:0},f,{d,n:'pudotus',h:'mid',kd:d>=12?1:0});M.fx.push({x:f.x,y:112+f.z-f.base-4,t:0,txt:d>=12?'RYTINÄ!':null});sThud(d>=12)}}
  // reunan yli: tuki loppuu → pudotaan (korkeus säilyy, lähtöpohja nollaan)
  const off=f.base>0&&(!f.plat||f.x<f.plat.x0-2||f.x>f.plat.x1+2);
  if(off&&f.st==='fly')platLand(f,platBelow(f.x,H-1),H);// lyöty lentää tason reunan yli: putoaa lennossa
  else if(off&&f.y===0){if(f!==e&&f.plat&&!['fly','hit','down'].includes(f.st)){f.x=Math.max(f.plat.x0+4,Math.min(f.plat.x1-4,f.x))}
   else{platLand(f,platBelow(f.x,H-1),H);if(f.y>0){f.vy=Math.min(f.vy,0);if(['idle','walk'].includes(f.st))f.st='jump'}}}
  const air=f.y>0;if(air){if(!f.inAir){f.inAir=1;f.topH=H}if(H>f.topH)f.topH=H}
  // laskeutuminen tasolle: putoava ylittää tason pinnan seuraavassa askeleessa
  if(air&&f.vy<=0){const Hn=H+f.vy*dt-220*dt*dt;let best=null;for(const p of P)if(p.h>f.base&&f.x>=p.x0&&f.x<=p.x1&&p.h<=H+.01&&p.h>=Hn-1&&(!best||p.h>best.h))best=p;if(best)platLand(f,best,H)}
  // tasolla: syvyyskaista ja kuljetus
  const p=f.plat;if(p&&f.base===p.h){if(p.zr)f.z=Math.max(p.zr[0],Math.min(p.zr[1],f.z));else f.z+=(p.z-f.z)*Math.min(1,dt*10);if(p.v&&f.y===0&&!['fly','down','ko'].includes(f.st))f.x+=p.v*dt;if(f!==e&&!['fly','hit'].includes(f.st))f.x=Math.max(p.x0+4,Math.min(p.x1-4,f.x))}
  // seinät ja esteet (L.walls): alempana kulkeva ei pääse läpi, vaan työntyy lähimmälle puolelle
  if(WL)for(const w of WL)if(f.x>w.x0&&f.x<w.x1&&f.base+f.y<w.top){f.x=f.x-w.x0<w.x1-f.x?w.x0:w.x1;if(f.st!=='fly')f.vx=0}}
 platAllies(dt);platBags(dt)}
/* Liittolaiset seuraavat Esaa tasolta toiselle hetken viiveellä (hyppy perään) */
function platAllies(dt){const e=M.e;if(e.y>0||!platFree(e))return;for(const a of M.al){if(a.atk||a.tired>0||a.y>0||['fly','down','ko','roll','kip'].includes(a.st)){a.hopT=0;continue}
 if((a.plat||null)===(e.plat||null)&&a.base===e.base){a.hopT=0;if(a.plat)a.x=Math.max(a.plat.x0+4,Math.min(a.plat.x1-4,a.x));continue}
 a.hopT=(a.hopT||0)+dt;if(a.hopT<PLAT_ALLY.delay)continue;a.hopT=0;const p=e.plat,off=ALLY[a.kind].fx*.6;
 a.x=p?Math.max(p.x0+6,Math.min(p.x1-6,e.x+off)):e.x+off;a.plat=p;a.base=p?p.h:0;a.z=p?p.z:e.z;a.y=.01;a.vy=PLAT_ALLY.hop;a.st='jump';a.vx=0;a.inAir=0}}
/* Laukut: hihnalla kuljetus, reunalta putoaminen, osuma Esaan hihnalla, Esan lyönti pudottaa, putoava osuu alla olevaan */
function bagSpawn(x,h,p){if((M.bags||(M.bags=[])).length>=BAG.max)return;M.bags.push({x,h,p,z:p?p.z:PLATZ0,vy:0,vx:0,c:pick(BAG.cols),t:0})}
function platBags(dt){if(!M.bags)return;const e=M.e;
 for(const b of M.bags){b.t+=dt;
  if(b.p){b.x+=b.p.v*dt;if(b.x<b.p.x0-2||b.x>b.p.x1+2){b.vx=b.p.v*.8;b.p=null;b.vy=0}
   else if(e.plat===b.p&&e.y<4&&Math.abs(e.x-b.x)<BAG.w*.8&&!b.cd&&platFree(e)&&!['fly','down','ko'].includes(e.st)){b.cd=1;mjDamage({team:'x',x:b.x-Math.sign(b.p.v||1),face:Math.sign(b.p.v)||1,dm:1/.85},e,{d:BAG.hit,n:'punch',h:'lo'})}
   if(b.cd&&Math.abs(e.x-b.x)>BAG.w*1.5)b.cd=0;
   const a=e.atk;if(a&&a.t>=a.m.st&&a.t<=a.m.st+a.m.ac&&e.plat===b.p&&Math.sign(b.x-e.x)===e.face&&Math.abs(b.x-e.x)<reachOf(a.m,1,.5)){b.vx=e.face*70;b.vy=60;b.p=null;tn(500,300,.1,.15,'square')}}
  else{const H0=b.h;b.vy-=BAG.g*dt;b.h+=b.vy*dt;b.x+=b.vx*dt;
   for(const f of M.ents){if(f.dead||f.hitBag===b||f.st==='fly')continue;if(Math.abs(f.x-b.x)<7&&b.h<f.base+f.y+44&&b.h>f.base+f.y+4&&b.vy<0){f.hitBag=b;mjDamage({team:'x',x:b.x,face:Math.sign(f.x-b.x)||1,dm:1/.85},f,{d:BAG.drop,n:'punch',h:'hi'})}}
   const q=b.vy<0?platBelow(b.x,H0):null;if(q&&b.h<=q.h){b.h=q.h;b.p=q;b.z=q.z;b.vy=0;b.vx=0}else if(b.h<=0){b.h=0;b.vy=0;b.vx=0;b.gone=b.gone||b.t+1.2}}}
 M.bags=M.bags.filter(b=>!(b.gone&&b.t>b.gone))}
/* Piirto: tasot (kansi, kuljetusnuolet liikkuvat, tukevat jalat lähimpään alempaan tasoon tai lattiaan, päätypylväät) ja laukut */
function platDraw(T){const c=M.cam,P=M.L.plats;for(const p of P){const x0=p.x0-c,x1=p.x1-c;if(p.deck||x1<-10||x0>W+10)continue;// kansi (deck) piirretään kenttäkohtaisesti
 const top=112+p.z-p.h,col=p.col||'#4a5a7a';
  for(let px=p.x0+10;px<p.x1-4;px+=36){const below=platBelow(px,p.h-1),fy=112+p.z-(below?below.h:0),sx=px-c;R('#2a2e38',sx,top+9,5,fy-top-9);R('#3a3e48',sx,top+9,1.5,fy-top-9);R('#1e2028',sx-2,fy-2,9,2)}
  R('#22242c',x0,top,x1-x0,4);R('#3a3c46',x0,top,x1-x0,1);R(col,x0,top+4,x1-x0,5);R('#16181e',x0,top+9,x1-x0,1);
  if(p.v){const ph=((T*p.v)%10+10)%10;g.fillStyle='rgba(232,238,248,.7)';for(let px=x0+ph;px<x1-3;px+=10){g.beginPath();const ay=top+6.5;if(p.v>0){g.moveTo(px,ay-1.5);g.lineTo(px+3,ay);g.lineTo(px,ay+1.5)}else{g.moveTo(px+3,ay-1.5);g.lineTo(px,ay);g.lineTo(px+3,ay+1.5)}g.fill()}}
  R('#5a5e6a',x0-3,top-1,4,10);R('#5a5e6a',x1-1,top-1,4,10)}}
function bagDraw(b,T){const x=b.x-M.cam,y=112+b.z-b.h;if(b.gone&&Math.sin(T*30)>0)return;R(b.c,x-BAG.w/2,y-BAG.h,BAG.w,BAG.h);R('rgba(0,0,0,.3)',x+BAG.w/2-2,y-BAG.h,2,BAG.h);R('#1a1a1a',x-2,y-BAG.h-2,4,2);R('rgba(255,255,255,.2)',x-BAG.w/2,y-BAG.h,BAG.w,1)}
