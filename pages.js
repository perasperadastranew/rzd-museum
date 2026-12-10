(function(){
var here=location.pathname.split('/').pop()||'index.html',st=document.getElementById('stage');if(!st)return;
function byText(t,sel){return [].slice.call(st.querySelectorAll(sel||'span,div,a')).filter(function(e){return e.children.length===0&&e.textContent.trim()===t})}
function toast(m){var t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);background:#1C1C1E;color:#fff;padding:12px 18px;border-radius:12px;font:500 14px Inter,sans-serif;z-index:10000;max-width:80vw';document.body.appendChild(t);setTimeout(function(){t.remove()},2400)}
function chips(row,onPick){var cs=[].slice.call(row.children);var on=cs[0].getAttribute('style'),off=cs[1]?cs[1].getAttribute('style'):on;
 cs.forEach(function(c){c.style.cursor='pointer';c.setAttribute('role','button');c.tabIndex=0;var f=function(){cs.forEach(function(x){x.setAttribute('style',off);x.style.cursor='pointer'});c.setAttribute('style',on);c.style.cursor='pointer';onPick(c.textContent.trim())};c.onclick=f;c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}})}
if(here==='tickets.html'){
 var inp=st.querySelector('input[placeholder*="категори"]');if(inp){var box=inp.closest('div').parentElement.nextElementSibling;
  var empty=document.createElement('span');empty.textContent='Категория не найдена — полный перечень в документе музея';empty.style.cssText='display:none;font:500 14px Inter;color:#6B6B70;align-self:center';box.appendChild(empty);
  inp.addEventListener('input',function(){var q=inp.value.trim().toLowerCase(),n=0;[].slice.call(box.children).forEach(function(c){if(c===empty)return;var ok=!q||c.textContent.toLowerCase().indexOf(q)>=0||/все категории/i.test(c.textContent);c.style.display=ok?'':'none';if(ok&&!/все категории/i.test(c.textContent))n++});empty.style.display=n?'none':'flex';
   [].slice.call(box.children).forEach(function(c){if(q&&c!==empty&&c.textContent.toLowerCase().indexOf(q)>=0){c.style.background='#FDE3E0'}else if(c!==empty){c.style.background=''}})})}}
if(here==='excursions.html'){
 var all=byText('Все','span')[0];if(all){var row=all.parentElement;
  var cards=[].slice.call(st.querySelectorAll('section')).slice(1);
  chips(row,function(t){var map={'Все':null,'С аудиогидом':/Экскурсия|Программа/,'Фильмы':/Фильм/,'С гидом':null,'Квесты':/Квест/,'Квизы':null,'Детям':/Квест/};
   if(t==='С гидом'){toast('Экскурсии с гидом — сборная группа 500 ₽ и своя группа по заявке, вверху страницы')}
   if(t==='Квизы'){toast('Квизы — расписание уточняется у музея')}
   if(t==='Детям'){toast('Детские программы — на странице «Детям»')}
   var re=map[t];
   [].slice.call(st.querySelectorAll('section *')).forEach(function(){});
   st.querySelectorAll('[data-k]').forEach(function(x){x.style.opacity=''});
   var labs=[].slice.call(st.querySelectorAll('div,span')).filter(function(e){return e.children.length===0&&/^(Экскурсия|Фильм|Программа)$/.test(e.textContent.trim())});
   labs.forEach(function(l){var d=l;while(d.parentElement&&d.offsetHeight<300)d=d.parentElement;d.style.transition='opacity .25s';d.style.opacity=(!re||re.test(l.textContent))?'':'.25'});
   var q=byText('Квесты','h2,div,span').filter(function(e){return e.offsetHeight>30&&!row.contains(e)})[0];if(q){var qs=q.closest('section')||q.parentElement;qs.style.transition='opacity .25s';qs.style.opacity=(!re||re.test('Квест'))?'':'.25'}
})}}
if(here==='trainer.html'){
 var bar=byText('12:00 / 1 место','div')[0];
 byText('Выбрать','span').forEach(function(b){var r=b.parentElement;r.style.cursor='pointer';
  r.onclick=function(){var tm=r.firstElementChild.textContent.replace(/\s/g,''),stat=r.children[1].textContent.trim();
   if(/Мест нет/.test(stat)){toast('На '+tm+' мест нет — выберите другой сеанс');return}
   [].slice.call(r.parentElement.children).forEach(function(x){x.style.boxShadow=''});r.style.boxShadow='inset 0 0 0 2px #D72E2E';
   if(bar)bar.textContent=tm+' / 1 место'}})}
if(here==='app.html'){
 var a=byText('В музее','span').filter(function(e){return e.parentElement.children.length===2})[0];
 if(a){chips(a.parentElement,function(t){[].slice.call(st.querySelectorAll('div')).filter(function(d){var c=d.firstElementChild;return c&&c.children.length===0&&/^(В музее|Вне музея)$/.test(c.textContent.trim())&&d.offsetHeight>100}).forEach(function(d){d.style.transition='opacity .25s';d.style.opacity=d.firstElementChild.textContent.trim()===t?'':'.3'})})}}
})();
