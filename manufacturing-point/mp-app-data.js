// Produced by Jack Orville Rose Jr.
/* Manufacturing Point — split apps, step 1 (runs after the data files, before the engine).
   window.MP_APP is written into each industry / game page by tools/build.mjs. It lists the plants that app builds.
   Everything else is taken out of the data here, so the engine, the 3D world, the plant list and the orders all see
   only this industry's sites. Industrial Park plants that are kept are moved into a compact grid so the park stays small. */
(function(){'use strict';
const A=window.MP_APP,D=window.SIMDATA;if(!A||!D||!A.plants)return;
const keep=new Set(A.plants);
// 1. plants: Industrial Park plants of other industries are taken out of the data. Main-campus plants stay in the data
//    (the engine and the world look some of them up by name) but only this app's sites are built and run (campus mode).
for(let i=D.PLANTS.length-1;i>=0;i--){const p=D.PLANTS[i];if(p.park&&!keep.has(p.id)){D.PLANTS.splice(i,1);['CATGEN','HEAD'].forEach(k=>{if(D[k])delete D[k][p.id];});}}
const have=new Set(D.PLANTS.map(p=>p.id)),built=D.PLANTS.filter(p=>keep.has(p.id));
// 2. company divisions (the org chart and the campus menu)
if(D.COMPANY&&Array.isArray(D.COMPANY.divs))D.COMPANY.divs=D.COMPANY.divs.map(d=>{const c=d.slice();c[3]=(d[3]||[]).filter(id=>have.has(id));return c;}).filter(d=>d[3].length);
// 3. Industrial Park: pack the kept plants into rows of 10 from the park's south edge
const park=D.PLANTS.filter(p=>p.park);
if(D.PARK){
 if(!park.length){delete D.PARK;D.PARK_ON=false;D.PARK2_ON=false;}
 else{const COLX=i=>-630+i*140,ROWZ=r=>-800-r*80;park.forEach((p,j)=>{p.pos=[COLX(j%10),ROWZ(Math.floor(j/10))];});
  const rows=Math.ceil(park.length/10);D.PARK.z0=-745;D.PARK.z1=ROWZ(rows-1)-45;D.PARK2_ON=false;
  const groups=new Set(park.map(p=>p.div).filter(Boolean)).size;
  D.PARK.label=park.length+' plant'+(park.length>1?'s':'')+' · '+groups+' industry group'+(groups===1?'':'s');}
}
// 4. courses: keep only the ones whose every lesson is taught at a station or site that this app builds
if(Array.isArray(window.QUC)){const st=new Set();built.forEach(p=>{st.add(p.id);st.add(p.code);(p.stations||[]).forEach(s=>st.add(s.id));});
 const ok=c=>Array.isArray(c.s)&&c.s.every(l=>!l||l[1]==null||st.has(l[1]));
 const before=window.QUC.length;for(let i=window.QUC.length-1;i>=0;i--)if(!ok(window.QUC[i]))window.QUC.splice(i,1);
 window.MP_APP.coursesDropped=before-window.QUC.length;}
// 5. the guided tour: only stops that still exist
if(Array.isArray(D.TOUR)){const st=new Set();built.forEach(p=>(p.stations||[]).forEach(s=>st.add(s.id)));D.TOUR=D.TOUR.filter(t=>t&&(!t.st||st.has(t.st)));}
window.MP_APP.sel=built.map(p=>p.id);
})();
