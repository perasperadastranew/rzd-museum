(function(){
var st=document.getElementById('stage'),W=+st.dataset.w,phone=document.body.classList.contains('phone');
function fit(){ if(phone){st.style.zoom=Math.min(1,(innerWidth-24)/W);return} st.style.zoom=innerWidth/W; }
fit(); addEventListener('resize',fit);
var nav=document.getElementById('pnav'),b=document.getElementById('pbtn');
b.onclick=function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('#plist a').forEach(function(a){if(a.getAttribute('href')===here)a.classList.add('cur')});
var R=[[/^(со17|с\.68|п36|«?сокол|эр-)/i,'exhibit.html'],[/(пассажирский|грузовой) паровоз|скоростной поезд/i,'exhibit.html'],[/купить|билеты|посещение|тариф/i,'tickets.html'],[/3d-карт|на карте|карт|как дойти|маршрут сюда/i,'map.html'],[/обзорн|маршрут/i,'route.html'],
[/экскурс|квест/i,'excursions.html'],[/детям|детск|занятия|профориент/i,'kids.html'],[/календар|анонс|праздн|объявлен|выставк|подробнее/i,'calendar.html'],[/приложени|скачать/i,'app.html'],
[/тренаж/i,'trainer.html'],[/встала на рельсы|история железных/i,'history.html'],[/экспозиц|все экспонаты|историческое депо|современный корпус|под открытым небом/i,'expo.html'],
[/паровоз|тепловоз|вагон|экспонат|электропоезд/i,'exhibit.html']];
st.querySelectorAll('a').forEach(function(a){
  var h=a.getAttribute('href')||'#';
  if(/^https?:/.test(h))return;
  var t=(a.innerText||a.getAttribute('aria-label')||'').trim(), to=null;
  if(a.querySelector('svg[aria-label*="Музей"]'))to='index.html';
  else for(var i=0;i<R.length;i++){if(R[i][0].test(t)){to=R[i][1];break}}
  if(to&&to!==here)a.setAttribute('href',to); else a.setAttribute('href','#');
});
// главная: анонс меняет первый экран, без поп-апа
if(here==='index.html'||here===''){
  var hero=st.querySelector('section'),himg=hero&&hero.querySelector('img'),htit=himg&&himg.nextElementSibling,hsub=htit&&htit.nextElementSibling;
  var orig=himg&&{src:himg.src,alt:himg.alt,t:htit.innerHTML,s:hsub.innerHTML,fs:htit.style.fontSize,pos:himg.style.objectPosition};
  var cards=[].slice.call(hero?hero.querySelectorAll('a'):[]).filter(function(a){return a.querySelector('img')&&/·/.test(a.innerText)});
  var back=document.createElement('a');back.href='#';back.textContent='← Музей';back.style.cssText='position:absolute;left:28px;top:24px;z-index:3;height:40px;padding:0 16px;border-radius:20px;background:rgba(255,255,255,.92);color:#1C1C1E;display:none;align-items:center;font:600 14px Inter';
  var more=document.createElement('a');more.textContent='Подробнее в календаре';more.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:330px;z-index:3;height:48px;padding:0 22px;border-radius:24px;background:#D72E2E;color:#fff;display:none;align-items:center;font:600 15px Inter';
  if(hero){hero.appendChild(back);hero.appendChild(more)}
  var hint=[].slice.call(hero?hero.querySelectorAll('*'):[]).filter(function(e){return /наведите на анонс/i.test(e.textContent)&&e.children.length===0})[0];
  if(hint)hint.textContent='Нажмите на анонс — он откроется на главном фото';
  function show(a,i){var img=a.querySelector('img'),sp=a.querySelectorAll('span'),cat=sp[1]?sp[1].textContent:'',tt=sp[sp.length-1].innerHTML;
    himg.style.transition='opacity .25s';himg.style.opacity=0;setTimeout(function(){himg.src=img.src;himg.style.objectPosition='50% 50%';himg.style.opacity=1},200);
    htit.innerHTML=tt;htit.style.fontSize='64px';hsub.textContent=cat;back.style.display='flex';more.style.display='flex';more.href='calendar.html#ann'+(i+1);
    cards.forEach(function(c){c.style.boxShadow=''});a.style.boxShadow='inset 0 0 0 3px #fff'}
  cards.forEach(function(a,i){a.setAttribute('href','#');a.addEventListener('click',function(e){e.preventDefault();show(a,i)})});
  back.addEventListener('click',function(e){e.preventDefault();himg.src=orig.src;himg.style.objectPosition=orig.pos;htit.innerHTML=orig.t;htit.style.fontSize=orig.fs;hsub.innerHTML=orig.s;back.style.display='none';more.style.display='none';cards.forEach(function(c){c.style.boxShadow=''})});
}
st.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.getAttribute('href')==='#')e.preventDefault()});
})();
