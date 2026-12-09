(function(){
var st=document.getElementById('stage'),W=+st.dataset.w,phone=document.body.classList.contains('phone');
function fit(){ if(phone){st.style.zoom=Math.min(1,(innerWidth-24)/W);return} st.style.zoom=innerWidth/W; }
fit(); addEventListener('resize',fit);
var nav=document.getElementById('pnav'),b=document.getElementById('pbtn');
b.onclick=function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o)};
var here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('#plist a').forEach(function(a){if(a.getAttribute('href')===here)a.classList.add('cur')});
var R=[[/^с\.68/i,'exhibit-s68.html'],[/^п36/i,'exhibit-p36.html'],[/^тэп80/i,'exhibit-tep80.html'],[/^(со17|«?сокол|эр-)/i,'exhibit.html'],[/(пассажирский|грузовой) паровоз|скоростной поезд/i,'exhibit.html'],[/купить|билеты|посещение|тариф/i,'tickets.html'],[/3d-карт|на карте|карт|как дойти|маршрут сюда/i,'map.html'],[/обзорн|маршрут/i,'route.html'],
[/экскурс|квест/i,'excursions.html'],[/детям|детск|занятия|профориент/i,'kids.html'],[/календар|анонс|праздн|объявлен|выставк|подробнее/i,'calendar.html'],[/приложени|скачать/i,'app.html'],
[/тренаж/i,'trainer.html'],[/встала на рельсы|история железных/i,'history.html'],[/экспозиц|все экспонаты|историческое депо|современный корпус|под открытым небом/i,'expo.html'],
[/паровоз|тепловоз|вагон|экспонат|электропоезд/i,'exhibit.html']];
st.querySelectorAll('a').forEach(function(a){
  var h=a.getAttribute('href')||'#';
  if(/^https?:/.test(h)||/\.html(#.*)?$/.test(h))return;
  var t=(a.innerText||a.getAttribute('aria-label')||'').trim(), to=null;
  if(a.querySelector('svg[aria-label*="Музей"]'))to='index.html';
  else for(var i=0;i<R.length;i++){if(R[i][0].test(t)){to=R[i][1];break}}
  if(to&&to!==here)a.setAttribute('href',to); else a.setAttribute('href','#');
});
st.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.getAttribute('href')==='#')e.preventDefault()});
})();
