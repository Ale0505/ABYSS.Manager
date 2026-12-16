// ABYSS · capa visual (solo presentación): tarjetas de avisos/eventos, contadores animados y efecto táctil.
(()=>{const v=document.getElementById('view');if(!v)return;
const IC=[[/^Entrega/,'▣'],[/^Pedido sin/,'◔'],[/^Stock/,'◉'],[/^Presupuesto/,'✦'],[/^Cobro/,'€']];
const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x!=null)e.textContent=x;return e};
function notice(n){const t=n.textContent.trim();n.textContent='';n.classList.add('notice');if(/^(Entrega|Stock|Pedido sin|Cobro)/.test(t))n.classList.add('warn');n.append(el('span','nic',(IC.find(i=>i[0].test(t))||[0,'◇'])[1]),el('span','ntx',t))}
function event(p){const m=/^(\d{4})-(\d{2})-(\d{2}) · (.*)$/.exec(p.textContent.trim());if(!m)return;const d=new Date(+m[1],m[2]-1,+m[3]),r=el('div','event'),b=el('div','evdate');b.append(el('b','',d.getDate()),el('small','',d.toLocaleDateString('es-ES',{month:'short'}).replace('.','')));r.append(b,el('span','ntx',m[4]));p.replaceWith(r)}
function count(b){b.dataset.cu=1;const t=b.textContent.trim(),money=/€/.test(t),n=parseFloat(t.replace(/[^\d,-]/g,'').replace(',','.'));if(!isFinite(n)||!/^-?[\d.,]+\s?€?$/.test(t)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),f=x=>money?x.toLocaleString('es-ES',{style:'currency',currency:'EUR'}):String(Math.round(x));(function s(now){const k=Math.min(1,(now-t0)/800),e=1-Math.pow(1-k,3);b.textContent=k<1?f(n*e):t;if(k<1)requestAnimationFrame(s)})(t0)}
let q=0,obs;function run(){q=0;obs.disconnect();try{const avisos=typeof page!=='undefined'&&page==='Avisos';
v.querySelectorAll('article:not([data-ui])').forEach(a=>{a.dataset.ui=1;const h=a.querySelector('h2')?.textContent;
if(h==='Próximos compromisos'){a.classList.add('feed');[...a.querySelectorAll(':scope>p')].forEach(event)}
else if(h==='Avisos'){a.classList.add('feed');a.querySelectorAll(':scope>p').forEach(p=>{p.classList.add('x');const n=el('div','');n.textContent=p.textContent;p.replaceWith(n);notice(n)})}
else if(avisos&&!a.children.length&&!a.classList.contains('hero'))notice(a)});
v.querySelectorAll('.big:not([data-cu])').forEach(count)}finally{obs.observe(v,{childList:true,subtree:true})}}
obs=new MutationObserver(()=>{if(!q&&v.querySelector('article:not([data-ui]),.big:not([data-cu])'))q=requestAnimationFrame(run)});obs.observe(v,{childList:true,subtree:true});run();
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=el('span','rip');s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)},{passive:true});
if(navigator.vibrate)document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('aside button'))navigator.vibrate(8)});
})();
