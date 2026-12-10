(function(){
var IC={"depot": "<img src=\"../app/b/bld_depot.png?v=1\" alt=\"\">", "modern": "<img src=\"../app/b/bld_modern.png?v=1\" alt=\"\">", "outdoor": "<img src=\"../app/b/bld_outdoor.png?v=1\" alt=\"\">"};
var NAME={modern:'Корпус',depot:'Депо',outdoor:'Под небом'};
var ST={depot:'3–5',modern:'1–2',outdoor:'6'};
var INFO={depot:['1857–1858 / Петергофская железная дорога','Историческое депо','Станции 3–5'],
 modern:['2017 / у Балтийского вокзала','Современный корпус','Станции 1–2'],
 outdoor:['Паровоз у входа и наружные пути','Под открытым небом','Станция 6']};
function kind(t){return /Совр|Корпус|корпус/.test(t)?'modern':/[Дд]епо/.test(t)?'depot':/неб|Площадк/.test(t)?'outdoor':null;}
function goHome(d){try{var t=[].find.call(d.querySelectorAll('nav.campus-tabs button'),function(b){return b.getAttribute('aria-pressed')==='true'});
  var k=t&&t.dataset.ic;var l=[].find.call(d.querySelectorAll('.district-label'),function(x){return kind(x.textContent)===k;});
  if(l){l.click();return;}if(t)t.click();}catch(e){}}
function tab(d,k){return [].find.call(d.querySelectorAll('nav.campus-tabs button'),function(z){return z.dataset.ic===k;});}
function toBuilding(d,k){var l=[].find.call(d.querySelectorAll('.district-label'),function(x){return kind(x.textContent)===k;});
  if(l)l.click();setTimeout(function(){var t=tab(d,k);if(t)t.click();},160);}
function appGo(d,id){try{var w=d.defaultView.parent;while(w&&!w.appGo&&w!==w.parent)w=w.parent;if(w&&w.appGo)w.appGo(id);}catch(e){}}
function room(d,bt,bc){
  var kick=(d.querySelector('.guide-kicker')||{}).textContent||'',ttl=(d.querySelector('.guide-title')||{}).textContent||'';kick=kick.trim();ttl=ttl.trim();
  var k=kind(kick);bc.dataset.k=k||'';
  bt.querySelector('.be').textContent=kick;bt.querySelector('.bt').textContent=ttl;
  bc.querySelector('.bl').textContent=k?NAME[k]:'Назад';
  var rs=d.querySelector('.rsheet');
  if(!rs){rs=d.createElement('div');rs.className='rsheet';rs.innerHTML='<div class="rh">Залы</div><div class="rr"></div><div class="rx"></div><button type="button" class="rn"></button>';d.body.appendChild(rs);}
  var key=kick+'|'+ttl;if(rs.dataset.key===key){bc.style.bottom=(rs.offsetHeight+24)+'px';return;}rs.dataset.key=key;
  var sec=[].find.call(d.querySelectorAll('.directory section'),function(x){return x.dataset.district===kick;});
  var bs=sec?[].slice.call(sec.querySelectorAll('button')):[];
  var rr=rs.querySelector('.rr');rr.innerHTML='';var cur=-1;
  bs.forEach(function(b,i){var c=d.createElement('button');c.type='button';c.textContent=b.textContent.trim();if(c.textContent===ttl){c.className='on';cur=i;}c.onclick=function(){b.click();};rr.appendChild(c);});
  rs.querySelector('.rh').textContent=bs.length>1?'Залы корпуса / '+bs.length:'Зал';
  var rx=rs.querySelector('.rx');rx.innerHTML='';
  [].forEach.call(d.querySelectorAll('aside.guide ul.exhibits li a'),function(a){
    var n=(a.querySelector('small')||{}).textContent||'';var nm=a.textContent.replace(n,'').trim();
    var c=d.createElement('button');c.type='button';c.className='rex';
    c.innerHTML='<span class="rno">'+n+'</span><span class="rtx"><span class="rk">Станция аудиогида</span><span class="rnm">'+nm+'</span></span><span class="rgo">→</span>';
    c.onclick=function(){appGo(d,'ExhibitAir');};rx.appendChild(c);});
  rx.style.display=rx.children.length?'':'none';
  var rn=rs.querySelector('.rn');
  if(bs.length>1){var nx=bs[(cur+1)%bs.length];rn.style.display='';rn.textContent='Следующий зал: '+nx.textContent.trim()+' →';rn.onclick=function(){nx.click();};}
  else rn.style.display='none';
  var on=rr.querySelector('.on');if(on)rr.scrollLeft=Math.max(0,on.offsetLeft-16);
  bc.style.bottom=(rs.offsetHeight+24)+'px';
}
function deco(d){
  d.querySelectorAll('nav.campus-tabs button').forEach(function(b){
    var k=b.dataset.ic||kind(b.textContent);if(!k)return;if(b.querySelector('.bic'))return;
    b.dataset.ic=k;b.innerHTML='<span class="bic">'+IC[k]+'</span><span>'+NAME[k]+'</span><span class="bst">'+ST[k]+'</span>';
  });
  d.querySelectorAll('.district-label').forEach(function(b){
    if(b.querySelector('.lic'))return;var k=kind(b.textContent);if(!k)return;
    var s=d.createElement('span');s.className='lic';s.innerHTML=IC[k];b.insertBefore(s,b.firstChild);
  });
  if(!d.querySelector('.veil')){var v=d.createElement('div');v.className='veil';d.body.appendChild(v);}
  var bt=d.querySelector('.bigtitle');if(!bt){bt=d.createElement('div');bt.className='bigtitle';bt.innerHTML='<div class="be"></div><div class="bt"></div>';d.body.appendChild(bt);}
  var bc=d.querySelector('.backchip');if(!bc){bc=d.createElement('button');bc.type='button';bc.className='backchip';bc.innerHTML='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2L4 7l5 5"/></svg><span class="bl">Весь музей</span>';bc.onclick=function(){if(d.body.classList.contains('rm'))toBuilding(d,bc.dataset.k);else goHome(d)};d.body.appendChild(bc);}
  var c=d.querySelector('section.campus-card');
  var pk=d.querySelector('.pick3');
  if(c&&!pk){
    pk=d.createElement('div');pk.className='pick3';pk.innerHTML='<div class="row"></div>';
    var row=pk.querySelector('.row');
    [['depot','Историческое депо','Станции 3–5','Главный вход'],['modern','Современный корпус','Станции 1–2','По стеклянной галерее'],['outdoor','Под открытым небом','Станция 6','Наружные пути']].forEach(function(x){
      var b=d.createElement('button');b.type='button';
      b.innerHTML='<img class="pph" src="../app/b/ph_'+x[0]+'.jpg" alt=""><span class="pg"></span><span class="pt"><span class="ps">'+x[2]+'</span><span class="pn">'+x[1]+'</span><span class="pk">'+x[3]+'</span></span>';
      b.onclick=function(){var t=[].find.call(d.querySelectorAll('nav.campus-tabs button'),function(z){return z.dataset.ic===x[0];});if(t)t.click();};
      row.appendChild(b);
    });
    d.body.appendChild(pk);
  }
  var rm=!d.body.classList.contains('campus-view')&&!!d.querySelector('.guide-title')&&/^#./.test(d.defaultView.location.hash);
  d.body.classList.toggle('rm',rm);
  if(rm){room(d,bt,bc);return;}
  if(!d.body.classList.contains('ov')||1){var bl=bc.querySelector('.bl');if(bl&&bl.textContent!=='Весь музей')bl.textContent='Весь музей';}
  if(c){
    var h=c.querySelector('h2'),ht=h?h.textContent:'';
    var ov=/3 части|Музей ·/.test(ht);
    var k=(!ov&&/Историческое|Современный|Под открытым/.test(ht))?kind(ht):null;
    d.body.classList.toggle('ov',ov);
    pk.style.display=ov?'flex':'none';c.style.display=ov?'none':'';
    var tg=c.querySelector('.tags');if(!tg){tg=d.createElement('div');tg.className='tags';c.insertBefore(tg,c.firstChild);}
    if(tg.dataset.k!==String(k)){tg.dataset.k=String(k);tg.innerHTML=k?'<span class="tag r"><i></i>'+INFO[k][2]+'</span><span class="tag g">Открыто, вход до 17:00</span>':'';}
    var e=c.querySelector('.cic');if(!e){e=d.createElement('span');e.className='cic';c.appendChild(e);}
    if(e.dataset.k!==String(k)){e.dataset.k=String(k);e.innerHTML=k?IC[k]:'';e.style.display=k?'flex':'none';}
    if(k){bt.querySelector('.be').textContent=INFO[k][0];bt.querySelector('.bt').textContent=INFO[k][1];}
    bc.style.bottom=(c.offsetHeight+24)+'px';
  }
}
window.attachMapIcons=function(d){
  if(d.__icons)return;d.__icons=1;
  var st=d.createElement('style');st.textContent="@font-face{font-family:'DIN PT';src:url(../app/b/9b02ec9a5456e7adb3b714685abc40e6.otf) format('opentype');font-weight:500}html,body{background:#EAE6DC!important;font-family:Inter,system-ui,sans-serif!important;color:#1C1C1E;overflow:hidden!important;height:100%}body{padding:0!important;margin:0!important}header.mast,.page-title,nav.guide-tabs,footer,.map-credit,.campus-inventory,.open-search,*:has(>.map-zoom-in){display:none!important}main,.atlas{padding:0!important;margin:0!important;border:0!important;background:transparent!important}body.campus-view main .atlas .viewport,.atlas .viewport,.viewport{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;border:0!important;border-radius:0!important;background:#EAE6DC!important;box-shadow:none!important;margin:0!important}.viewport button:not(.campus-marker):not(.district-label):not(.main-entry-label){display:none!important}nav.campus-tabs{position:fixed!important;top:0;left:0;right:0;z-index:30;display:flex!important;flex-wrap:nowrap!important;gap:8px!important;padding:14px 14px 10px!important;margin:0!important;background:transparent!important;border:0!important;overflow-x:auto;scrollbar-width:none}nav.campus-tabs::-webkit-scrollbar{display:none}nav.campus-tabs button{flex:1 1 0!important;min-width:0!important;height:42px!important;padding:0 10px 0 6px!important;justify-content:center;border-radius:21px!important;border:0!important;background:#fff!important;color:#1C1C1E!important;font:600 13px Inter,sans-serif!important;box-shadow:0 6px 18px rgba(40,30,20,.10)!important;white-space:nowrap;display:flex!important;align-items:center;gap:6px}nav.campus-tabs button[aria-pressed=true]{background:#D72E2E!important;color:#fff!important}nav.campus-tabs .bic img{width:26px;height:26px;object-fit:contain;margin:-4px 0}nav.campus-tabs .bst{display:none}.campus-marker{background:#D72E2E!important;color:#fff!important;border:2px solid #fff!important;border-radius:50%!important;font:600 12px Inter!important}.district-label,.main-entry-label{text-shadow:none!important;font-family:Inter,sans-serif!important;transition:opacity .3s}.district-label{background:#fff!important;color:#1C1C1E!important;border-radius:14px!important;padding:4px 10px 4px 6px!important;font:600 12px Inter!important;box-shadow:0 6px 14px rgba(0,0,0,.12);display:inline-flex!important;align-items:center;gap:4px}.district-label *{text-shadow:none!important}.lic img{width:24px;height:24px;object-fit:contain;margin:-3px 0}.main-entry-label{background:#fff!important;color:#1C1C1E!important;border-radius:14px!important;padding:4px 10px!important;font:600 12px Inter!important;box-shadow:0 6px 14px rgba(0,0,0,.12)}body:not(.ov) .district-label,body:not(.ov) .main-entry-label{opacity:0!important;pointer-events:none}.veil{position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .7s ease;-webkit-backdrop-filter:blur(6px) saturate(.6);backdrop-filter:blur(6px) saturate(.6);background:rgba(234,230,220,.72);-webkit-mask-image:radial-gradient(ellipse 58% 26% at 50% 38%,transparent 55%,#000 100%);mask-image:radial-gradient(ellipse 58% 26% at 50% 38%,transparent 55%,#000 100%)}body:not(.ov) .veil{opacity:1}.map-labels,.route-markers{z-index:2}.bigtitle{position:fixed;left:16px;right:16px;top:78px;z-index:25;text-align:center;pointer-events:none;opacity:0;transform:translateY(-6px);transition:opacity .45s ease,transform .45s ease}body:not(.ov) .bigtitle{opacity:1;transform:none}.bigtitle .be{font:600 11px Inter;letter-spacing:.14em;text-transform:uppercase;color:#D72E2E}.bigtitle .bt{font-family:'DIN PT',Inter,sans-serif;font-weight:500;text-transform:uppercase;font-size:30px;line-height:1;margin-top:8px;color:#1C1C1E;letter-spacing:-.01em}.backchip{position:fixed;left:16px;z-index:25;height:40px;padding:0 16px 0 12px;border-radius:20px;border:0;background:#fff;color:#1C1C1E;font:600 13px Inter;display:none;align-items:center;gap:6px;box-shadow:0 6px 18px rgba(40,30,20,.12);cursor:pointer}body:not(.ov) .backchip{display:flex}section.campus-card{position:fixed!important;left:12px!important;right:12px!important;bottom:12px!important;z-index:30;margin:0!important;padding:18px 18px 16px!important;border:0!important;border-radius:28px!important;background:#fff!important;color:#1C1C1E!important;box-shadow:0 -4px 30px rgba(40,30,20,.10)!important;min-height:0!important}.campus-card .campus-stations{display:none!important}.campus-card .tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.campus-card .tag{height:28px;padding:0 12px;border-radius:14px;display:inline-flex;align-items:center;gap:6px;font:600 12px Inter}.campus-card .tag.r{background:#D72E2E;color:#fff}.campus-card .tag.r i{width:6px;height:6px;border-radius:3px;background:#fff;display:block}.campus-card .tag.g{background:#2F6B4F;color:#fff}.campus-card h2{margin:0!important;font-family:'DIN PT',Inter,sans-serif!important;font-weight:500!important;font-size:28px!important;line-height:1!important;text-transform:uppercase;letter-spacing:-.01em;color:#1C1C1E!important}.campus-card .campus-note{display:inline-flex!important;margin:12px 0 0!important;padding:7px 12px!important;border-radius:12px;background:#F1EEE8;font:500 13px Inter!important;color:#3A3B3E!important}.campus-card .campus-actions{display:flex!important;gap:8px!important;margin-top:16px!important}.campus-card .campus-actions button{flex:1;height:50px!important;min-height:0!important;border-radius:25px!important;border:0!important;font:600 14px Inter!important;padding:0 10px!important;box-shadow:none!important;white-space:nowrap}.campus-card .campus-enter{background:#1C1C1E!important;color:#fff!important}.campus-card .campus-listen{background:#D72E2E!important;color:#fff!important;font-size:13px!important}.cic{position:absolute;right:16px;top:58px;width:58px;height:58px;border-radius:16px;background:#F4EFE6;align-items:center;justify-content:center}.cic img{width:52px;height:52px;object-fit:contain}.campus-card h2{padding-right:64px}.pick3{position:fixed;left:0;right:0;bottom:12px;z-index:30;flex-direction:column}.pick3 .ph{display:flex;justify-content:space-between;align-items:baseline;margin:0 12px;padding:14px 16px 0;background:#fff;border-radius:28px 28px 0 0}.pick3 .ph b{font-family:'DIN PT',Inter,sans-serif;font-weight:500;text-transform:uppercase;font-size:20px}.pick3 .ph span{font:500 12px Inter;color:#5F6064}.pick3 .row{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 24px;padding:0 16px 4px;margin:0;background:transparent;scroll-padding:0 16px;scrollbar-width:none}.pick3 .row::-webkit-scrollbar{display:none}.pick3 button{position:relative;flex:none;width:78%;height:190px;border:0;border-radius:24px;overflow:hidden;padding:0;scroll-snap-align:start;cursor:pointer;background:#ddd;box-shadow:0 10px 30px rgba(40,30,20,.22);text-align:left}.pick3 .pph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pick3 .pg{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 25%,rgba(0,0,0,.72))}.pick3 .pt{position:absolute;left:14px;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-start;color:#fff;font-family:Inter,sans-serif}.pick3 .ps{height:22px;padding:0 9px;border-radius:11px;background:#D72E2E;color:#fff;font:600 11px Inter;display:inline-flex;align-items:center}.pick3 .pn{font-family:'DIN PT',Inter,sans-serif;font-weight:500;text-transform:uppercase;font-size:22px;line-height:1;margin-top:8px}.pick3 .pk{font:400 12px Inter;opacity:.85;margin-top:4px}.pick3 button:active{transform:scale(.98)}body.rm .veil{opacity:0!important}body.rm nav.campus-tabs{display:none!important}body.rm .bigtitle{top:24px}.rsheet{display:none;position:fixed;left:12px;right:12px;bottom:12px;z-index:30;background:#fff;border-radius:28px;padding:16px 0 16px;box-shadow:0 -4px 30px rgba(40,30,20,.10)}body.rm .rsheet{display:block}.rsheet .rh{font:600 11px Inter;letter-spacing:.14em;text-transform:uppercase;color:#8A8B8F;padding:0 18px 10px}.rsheet .rr{display:flex;gap:6px;overflow-x:auto;padding:0 16px 2px;scrollbar-width:none}.rsheet .rr::-webkit-scrollbar{display:none}.rsheet .rr button{flex:none;height:34px;padding:0 14px;border-radius:17px;border:0;background:#F1EEE8;color:#1C1C1E;font:600 13px Inter;white-space:nowrap;cursor:pointer}.rsheet .rr button.on{background:#1C1C1E;color:#fff}.rsheet .rx{padding:12px 12px 0;display:flex;flex-direction:column;gap:8px}.rsheet .rex{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#F7F4EE;border-radius:20px;padding:10px 14px 10px 10px;text-align:left;cursor:pointer}.rsheet .rno{flex:none;width:40px;height:40px;border-radius:20px;background:#D72E2E;color:#fff;display:flex;align-items:center;justify-content:center;font-family:'DIN PT',Inter,sans-serif;font-weight:500;font-size:18px}.rsheet .rtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.rsheet .rk{font:500 11px Inter;color:#8A8B8F}.rsheet .rnm{font:600 15px/1.2 Inter;color:#1C1C1E}.rsheet .rgo{font:600 18px Inter;color:#1C1C1E}.rsheet .rn{display:block;margin:12px 12px 0;width:calc(100% - 24px);height:48px;border-radius:24px;border:0;background:#1C1C1E;color:#fff;font:600 14px Inter;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 16px}section.campus-card{padding:14px 16px 14px!important}.campus-card .campus-note{display:none!important}.campus-card .tags{margin-bottom:10px!important}.campus-card h2{font-size:24px!important;padding-right:56px}.campus-card .campus-actions{margin-top:14px!important}.campus-card .campus-actions button{height:46px!important}.cic{top:14px!important;right:14px!important;width:48px!important;height:48px!important;border-radius:14px!important}.cic img{width:44px!important;height:44px!important}";d.head.appendChild(st);
  var t=0;deco(d);d.defaultView.addEventListener('hashchange',function(){setTimeout(function(){deco(d)},60)});
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){deco(d)},30);}).observe(d.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']});
};
})();
