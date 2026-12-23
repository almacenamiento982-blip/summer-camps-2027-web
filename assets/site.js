(function(){var d=document,H=d.documentElement,B=d.body;
window.SC={L:function(l){H.lang=l;try{localStorage.sc27_l=l}catch(e){}if(B.dataset[l])d.title=B.dataset[l];d.querySelectorAll('[data-a-en]').forEach(function(e){e.setAttribute(e.dataset.at||'aria-label',e.dataset['a'+l[0].toUpperCase()+l[1]])});d.querySelectorAll('option[data-en]').forEach(function(o){o.textContent=o.dataset[l]});d.querySelectorAll('video').forEach(function(v){for(var i=0;i<v.textTracks.length;i++)v.textTracks[i].mode=v.dataset.voz!==l&&v.textTracks[i].language===l?'showing':'hidden'});if(SC.alCambiar)SC.alCambiar(l);pintar()},
hoy:function(){var q=new URLSearchParams(location.search).get('hoy');if(/^\d{4}-\d\d-\d\d$/.test(q||''))return q;var x=new Date();return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)},
precio:function(){return SC.hoy()<='2027-01-01'?449:549},
// mismas cuotas que cobra hoy la app: el mismo día de cada mes, antes de que empiece el camp, en partes iguales
cuotas:function(total,ini){var h=SC.hoy().split('-').map(Number),f=[],i=0;while(i<24){var a=h[0],m=h[1]-1+i,ul=new Date(Date.UTC(a,m+1,0)).getUTCDate(),x=new Date(Date.UTC(a,m,Math.min(h[2],ul))).toISOString().slice(0,10);if(x>=ini)break;f.push(x);i++}var c=Math.round(total*100),n=f.length||1,b=Math.round(c/n);return f.map(function(x,k){return{f:x,m:(k==n-1?c-b*(n-1):b)/100}})},
us:function(n){return'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}};
function pintar(){var p=SC.precio();d.querySelectorAll('[data-p]').forEach(function(e){e.textContent='$'+p});d.querySelectorAll('[data-of]').forEach(function(e){e.hidden=p!=449});d.querySelectorAll('[data-nof]').forEach(function(e){e.hidden=p==449});
d.querySelectorAll('[data-tot]').forEach(function(e){e.textContent='$'+(p*1.03).toFixed(2)});d.querySelectorAll('[data-cu]').forEach(function(e){var c=SC.cuotas(p*1.03,e.dataset.cu);e.hidden=c.length<2;if(c.length>1){e.querySelectorAll('[data-m]').forEach(function(x){x.textContent='$'+c[0].m.toFixed(2)});e.querySelectorAll('[data-n]').forEach(function(x){x.textContent=c.length})}})}
d.querySelectorAll('.idi button').forEach(function(b){b.onclick=function(){SC.L(b.dataset.l)}});
var cab=d.querySelector('.cab');if(cab&&!cab.classList.contains('s')){var f=function(){cab.classList.toggle('f',scrollY>40)};addEventListener('scroll',f,{passive:true});f()}
// apariciones
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});d.querySelectorAll('.ap').forEach(function(e){io.observe(e)})}else d.querySelectorAll('.ap').forEach(function(e){e.classList.add('v')});
// video de fondo: entra después de la foto; no se carga con ahorro de datos ni movimiento reducido
var v=d.querySelector('.por>video'),pa=d.querySelector('.pausa');if(v){var c=navigator.connection||{},no=c.saveData||/2g/.test(c.effectiveType||'')||matchMedia('(prefers-reduced-motion:reduce)').matches;
if(no){v.remove();pa.remove()}else{var quieto=false,ic=function(){pa.innerHTML=quieto?'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M4 2l12 7-12 7z"/></svg>':'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>';pa.setAttribute('aria-pressed',quieto)};
var ya=0,car=function(){if(ya)return;ya=1;v.src=matchMedia('(max-width:820px)').matches?v.dataset.cel:v.dataset.pc;v.play().catch(function(){})};v.addEventListener('playing',function(){v.classList.add('v');v.parentNode.classList.add('vv')},{once:true});addEventListener('load',function(){setTimeout(car,1600)});
pa.onclick=function(){quieto=!quieto;quieto?v.pause():v.play();ic()};ic();new IntersectionObserver(function(x){if(!ya||quieto)return;x[0].isIntersecting?v.play().catch(function(){}):v.pause()}).observe(v)}}
// mensaje en video
d.querySelectorAll('.jes .vi').forEach(function(b){var w=b.querySelector('video'),p=b.querySelector('.pl');var po=function(){w.poster=w.dataset.poster};'IntersectionObserver'in window?new IntersectionObserver(function(x,o){if(x[0].isIntersecting){po();o.disconnect()}},{rootMargin:'900px'}).observe(b):po();p.onclick=function(){if(!w.src)w.src=w.dataset.src;w.controls=true;p.hidden=true;w.play().catch(function(){});w.focus();SC.L(H.lang)};w.addEventListener('ended',function(){w.controls=false;p.hidden=false})});
// galería: botón de pausa
d.querySelectorAll('.gal .bt').forEach(function(b){b.onclick=function(){var q=b.closest('.gal').classList.toggle('q');b.setAttribute('aria-pressed',q)}});
// buscador y filtros
var bu=d.querySelector('[data-ir]');if(bu)bu.onsubmit=function(e){e.preventDefault();var s=bu.querySelector('select'),er=bu.querySelector('.er');if(!s.value){er.innerHTML='<span class="en">Choose a city to continue.</span><span class="es">Elige una ciudad para continuar.</span>';s.setAttribute('aria-invalid','true');s.focus();return}location.href=s.value+'/'+location.search};
if(bu)bu.querySelector('select').onchange=function(){this.removeAttribute('aria-invalid');bu.querySelector('.er').textContent=''};
var fi=d.querySelectorAll('.fil button');fi.forEach(function(b){b.onclick=function(){fi.forEach(function(x){x.setAttribute('aria-pressed',x==b)});d.querySelector('#cities .sed').classList.toggle('fl',b.dataset.f!='*');d.querySelectorAll('#cities .sed a').forEach(function(a){a.hidden=b.dataset.f!='*'&&a.dataset.r!=b.dataset.f&&a.dataset.m!=b.dataset.f})}});
// barra fija
var fj=d.querySelector('.fij'),ob=d.querySelectorAll('[data-obs]');if(fj&&ob.length){var vis=new Map();var o=new IntersectionObserver(function(x){x.forEach(function(e){vis.set(e.target,e.isIntersecting)});var a=false;vis.forEach(function(z){a=a||z});fj.classList.toggle('v',!a)});ob.forEach(function(e){o.observe(e)})}
// inicio de la inscripción desde la página de sede: guarda y continúa
var S;try{S=JSON.parse(localStorage.sc27||'null')}catch(e){}
var ini=d.querySelector('[data-inicio]');if(ini){if(S&&S.p&&!S.fin)['first','email','phone'].forEach(function(k){if(S.p[k])ini.elements[k].value=S.p[k]});
var gu=function(){var s;try{s=JSON.parse(localStorage.sc27||'null')}catch(e){}if(s&&s.pend)return;if(!s||s.fin)s={v:1,p:{}};s.p=s.p||{};['first','email','phone'].forEach(function(k){s.p[k]=ini.elements[k].value.trim()});s.c=ini.dataset.inicio;s.t=Date.now();try{localStorage.sc27=JSON.stringify(s)}catch(e){}};ini.addEventListener('input',gu);
ini.onsubmit=function(e){e.preventDefault();gu();location.href=ini.getAttribute('action')+'?camp='+ini.dataset.inicio+(location.search?'&'+location.search.slice(1):'')}}
if(S&&S.p&&S.p.first&&S.c&&!S.fin){var r=d.querySelector('.ret');if(r&&(!r.dataset.c||r.dataset.c==S.c)){r.hidden=false;r.querySelector('a').href=r.dataset.u+'?camp='+S.c}}
SC.L(H.lang)})();
