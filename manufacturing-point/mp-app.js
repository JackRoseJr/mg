// Produced by Jack Orville Rose Jr.
/* Manufacturing Point — split apps, step 2 (runs last). Starts the world for this app straight away, shows only the
   side-panel tabs for this game type, and adds a bar for switching game or going back to the library.
   window.MP_APP = {id, title, industry, game, start:'god'|'qu'|'ll', tabs:[...]|null, tab, games:[[label,href,on]], home} */
(function(){'use strict';
const A=window.MP_APP,S=window.SIM,D=window.SIMDATA;if(!A||!S||!D)return;
const $=q=>document.querySelector(q),esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.title=A.title+' — Manufacturing Point';
// ---- tabs for this game type (applied after every other tab hook) ----
if(A.tabs){const allow=new Set(A.tabs);let inner=S.tabsHook;
 const f=G=>{const r=inner?inner(G):G;return (r||[]).map(([g,t])=>[g,(t||[]).filter(x=>allow.has(x[0]))]).filter(([,t])=>t.length);};
 // later scripts that set their own hook are chained inside this filter, so the filter always runs last
 Object.defineProperty(S,'tabsHook',{configurable:true,get:()=>f,set:v=>{if(v!==f)inner=v;}});}
// ---- start ----
const begin=()=>{const K=window.__kpStart;if(!K){setTimeout(begin,50);return;}
 if(A.start==='ll'){const b=$('#kp-ll');if(b)b.click();return;}
 if(A.start==='qu'){K.single('qu');return;}
 if(A.sel&&A.sel.length){K.set(new Set(A.sel),A.industry);return;}
 K.god();};
setTimeout(begin,0);
// ---- when the world is ready: open this game's tab, show the bar ----
const first=()=>{const ids=A.sel||D.PLANTS.map(p=>p.id);return ids.find(id=>!A.support||!A.support.includes(id))||ids[0];};
const ready=()=>{const L=$('#loader');return L&&L.classList.contains('done')&&S.view;};
const t=setInterval(()=>{if(!ready())return;clearInterval(t);
 if(A.start==='god'){if(A.sel&&window.__kpStart)__kpStart.stopOthers(new Set(A.sel));const pid=first();try{if(pid&&S.selectPlant)S.selectPlant(pid);}catch(e){}}
 setTimeout(()=>{if(A.tab){S.tab=A.tab;S.dirtyPanel=true;try{S.renderPanel();}catch(e){console.warn('tab',e);}document.body.classList.remove('panelOff');}
  if(A.toast&&S.toast)S.toast(A.toast);},A.start==='god'?900:300);
 if(A.start!=='god')return;
 const old=$('#kp-llbar');if(old)old.remove();
 const bar=document.createElement('div');bar.id='kp-llbar';bar.className='camp';
 bar.innerHTML=`<b>${esc(A.icon||'🏭')} ${esc(A.industry)} · ${esc(A.gameName)} · ${(A.sel||D.PLANTS).length} sites</b>`+(A.games&&A.games.length>1?`<select id="mp-appgame" aria-label="Switch game">${A.games.map(([n,h,on])=>`<option value="${esc(h)}"${on?' selected':''}>${esc(n)}</option>`).join('')}</select>`:'')+`<a id="mp-apphome" href="${esc(A.home)}" style="color:#ffcf1f;font:600 13px Barlow,sans-serif;text-decoration:none;border:1px solid #2b3744;border-radius:8px;padding:5px 10px">All apps</a>`;
 document.body.appendChild(bar);const sel=$('#mp-appgame');if(sel)sel.onchange=e=>{location.href=e.target.value;};},400);
})();
