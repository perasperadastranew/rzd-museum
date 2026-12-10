(function(){
var IC={"depot": "<img src=\"../app/b/bld_depot.png?v=1\" alt=\"\">", "modern": "<img src=\"../app/b/bld_modern.png?v=1\" alt=\"\">", "outdoor": "<img src=\"../app/b/bld_outdoor.png?v=1\" alt=\"\">"};
var NAME={modern:'Корпус',depot:'Депо',outdoor:'Под небом'};
function kind(t){return /Совр|Корпус|корпус/.test(t)?'modern':/[Дд]епо/.test(t)?'depot':/неб|Площадк/.test(t)?'outdoor':null;}
function deco(d){
  d.querySelectorAll('nav.campus-tabs button').forEach(function(b){
    var k=b.dataset.ic||kind(b.textContent);if(!k)return;
    if(b.querySelector('.bic'))return;
    b.dataset.ic=k;b.innerHTML='<span class="bic">'+IC[k]+'</span><span>'+NAME[k]+'</span>';
  });
  var c=d.querySelector('section.campus-card');if(c){
    var h=c.querySelector('h2'),k=h&&kind(h.textContent)&&/Историческое|Современный|Под открытым/.test(h.textContent)?kind(h.textContent):null;
    var e=c.querySelector('.cic');
    if(!e){e=d.createElement('span');e.className='cic';c.appendChild(e);}
    if(e.dataset.k!==String(k)){e.dataset.k=String(k);e.innerHTML=k?IC[k]:'';e.style.display=k?'flex':'none';}
  }
}
window.attachMapIcons=function(d){
  if(d.__icons)return;d.__icons=1;
  var st=d.createElement('style');st.textContent="nav.campus-tabs button{display:flex!important;align-items:center;justify-content:center;gap:6px;--ln:#1C1C1E;--ac:#D72E2E;--tn:transparent}nav.campus-tabs button[aria-pressed=true]{--ln:#fff;--ac:#FF6B5E}.bic,.lic{display:inline-flex;flex:none}.bic img{width:30px;height:30px;object-fit:contain;margin:-4px 0}.district-label{display:inline-flex!important;align-items:center;gap:4px;--ln:#1C1C1E;--ac:#D72E2E;--tn:rgba(255,255,255,.85)}.lic img{width:26px;height:26px;object-fit:contain;margin:-3px 0}section.campus-card{position:relative!important;min-height:0!important}.campus-card h2{padding-right:72px}.cic{position:absolute;right:16px;top:16px;width:64px;height:64px;border-radius:16px;background:#F4EFE6;align-items:center;justify-content:center;--ln:#1C1C1E;--ac:#D72E2E;--tn:#fff}.cic img{width:58px;height:58px;object-fit:contain}";d.head.appendChild(st);
  var t=0;deco(d);
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){deco(d)},30);}).observe(d.body,{subtree:true,childList:true,characterData:true});
};
})();
