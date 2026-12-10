(function(){
var st=document.getElementById('stage'),W=+st.dataset.w,phone=document.body.classList.contains('phone');
var MOB={'index.html':'phone.html','':'phone.html','expo.html':'m-expo.html','calendar.html':'m-calendar.html','tickets.html':'m-tickets.html','map.html':'m-map.html','exhibit.html':'m-exhibit-so17.html','exhibit-s68.html':'m-exhibit-s68.html','exhibit-p36.html':'m-exhibit-p36.html','exhibit-tep80.html':'m-exhibit-tep80.html'};
var pg=location.pathname.split('/').pop();
var SW=Math.min(innerWidth,screen.width||innerWidth);if(SW<700&&!phone&&MOB[pg]!==undefined&&!/desktop/.test(location.search)){location.replace(MOB[pg]+location.hash);return}
function fit(){ if(phone){if(Math.min(innerWidth,screen.width||innerWidth)<500){st.style.zoom=Math.min(innerWidth,screen.width)/W;document.body.style.padding='0';st.style.borderRadius='0'}else st.style.zoom=Math.min(1,(innerWidth-24)/W);return} st.style.zoom=innerWidth/W; }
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
document.querySelectorAll('.topnav a').forEach(function(a){if(a.getAttribute('href')===here||(here.indexOf('exhibit')===0&&a.getAttribute('href')==='expo.html')||(here==='trains.html'&&a.getAttribute('href')==='expo.html'))a.style.color='#D72E2E'});
document.querySelectorAll('.lang .en').forEach(function(b){b.addEventListener('click',function(){var t=document.createElement('div');t.textContent='Английская версия появится на следующем этапе';t.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);background:#1C1C1E;color:#fff;padding:12px 18px;border-radius:12px;font:500 14px Inter,sans-serif;z-index:10000';document.body.appendChild(t);setTimeout(function(){t.remove()},2200)})});
st.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.getAttribute('href')==='#')e.preventDefault()});
})();
