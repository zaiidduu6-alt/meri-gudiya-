(function(){
var $=function(s,c){return(c||document).querySelector(s)},all=function(s){return[].slice.call(document.querySelectorAll(s))};
var screens=all('.screen'),prog=$('#prog'),song=$('#song'),mbtn=$('#music'),cur=0,busy=false,playing=false,wants=true;
var widths=['25%','50%','75%','100%','100%'];
function setMusic(on){playing=on;mbtn.classList.toggle('off',!on)}
function tryPlay(){if(!wants||playing)return;var p=song.play();if(p&&p.then)p.then(function(){setMusic(true)}).catch(function(){setMusic(false)})}
song.volume=.8;setMusic(false);tryPlay();
['pointerdown','touchstart','keydown','click'].forEach(function(ev){document.addEventListener(ev,function f(e){if(e.target===mbtn||mbtn.contains(e.target))return;tryPlay()},{passive:true})});
mbtn.addEventListener('click',function(){if(playing){wants=false;song.pause();setMusic(false)}else{wants=true;song.play().then(function(){setMusic(true)}).catch(function(){})}});
function rain(n,set){var fx=$('#fx');for(var i=0;i<n;i++){var s=document.createElement('span');s.className='p';s.textContent=set[Math.floor(Math.random()*set.length)];s.style.left=Math.random()*100+'vw';s.style.fontSize=(12+Math.random()*16)+'px';s.style.setProperty('--dx',(Math.random()*80-40)+'px');s.style.setProperty('--rot',(Math.random()*360-180)+'deg');s.style.animationDuration=(3+Math.random()*3.5)+'s';s.style.animationDelay=(Math.random()*1.2)+'s';fx.appendChild(s);setTimeout(function(el){el.remove()},9000,s)}}
var soft=['💗','🌷','♡','💕','✨'];
setInterval(function(){rain(1,soft)},1100);
function go(i){if(busy||i===cur)return;busy=true;var from=screens[cur];from.classList.remove('active');from.classList.add('out');
setTimeout(function(){from.classList.remove('out');from.style.display='';cur=i;screens[i].classList.add('active');prog.style.width=widths[i];window.scrollTo(0,0);rain(16,soft);busy=false},350)}
var env=$('#env'),opened=false;
function openEnv(){if(opened)return;opened=true;env.classList.add('open');$('#hint').textContent='opening your note… 💌';rain(14,soft);setTimeout(function(){go(1)},1800)}
env.addEventListener('click',openEnv);
env.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnv()}});
all('[data-next]').forEach(function(b){b.addEventListener('click',function(){go(cur+1)})});
var yes=$('#yes'),fin=$('#final');
yes.addEventListener('click',function(){if(!fin.hidden)return;yes.textContent='Maan gayiii! 💗';yes.classList.add('done');fin.hidden=false;rain(40,['💗','✨','🌷','♡','🥰']);setTimeout(function(){fin.scrollIntoView({behavior:'smooth',block:'center'})},300)});
var TXT='Maan gayiii! 💗 Gussa khatam, smile wapas, Muskaan! Ab sab theek hai. 💗';
$('#share').addEventListener('click',function(){var m=$('#msg');function ok(){m.textContent='Text copied! Ab Zaid ko send kar do 💗'}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(TXT).then(ok,function(){fb()})}else fb();
function fb(){var t=document.createElement('textarea');t.value=TXT;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();ok()}});
})();
