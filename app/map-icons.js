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
  d.querySelectorAll('.district-label').forEach(function(b){
    if(b.querySelector('.lic'))return;var k=kind(b.textContent);if(!k)return;
    var s=d.createElement('span');s.className='lic';s.innerHTML=IC[k];b.insertBefore(s,b.firstChild);
  });

  var vp=d.querySelector('.viewport');
  if(vp&&!vp.querySelector('.veil')){var v=d.createElement('div');v.className='veil';var cv=vp.querySelector('canvas');var host=cv?cv.parentNode:vp;if(host===vp)vp.insertBefore(v,vp.firstChild.nextSibling);else host.parentNode.insertBefore(v,host.nextSibling);}
  var c=d.querySelector('section.campus-card');if(c){
    var h=c.querySelector('h2'),k=h&&kind(h.textContent)&&/Историческое|Современный|Под открытым/.test(h.textContent)?kind(h.textContent):null;
    var e=c.querySelector('.cic');
    if(!e){e=d.createElement('span');e.className='cic';c.appendChild(e);}
    if(e.dataset.k!==String(k)){e.dataset.k=String(k);e.innerHTML=k?IC[k]:'';e.style.display=k?'flex':'none';}
  }
  var pk=d.querySelector('.pick3');
  if(c&&!pk){
    pk=d.createElement('div');pk.className='pick3';
    [['depot','Депо','Историческое','Станции 3–5'],['modern','Корпус','Современный','Станции 1–2'],['outdoor','Под небом','Открытые пути','Станция 6']].forEach(function(x){
      var b=d.createElement('button');b.type='button';b.innerHTML='<span class="pim">'+IC[x[0]]+'</span><span class="pn">'+x[1]+'</span><span class="pk">'+x[2]+'</span><span class="ps">'+x[3]+'</span>';
      b.onclick=function(){var t=[].find.call(d.querySelectorAll('nav.campus-tabs button'),function(z){return z.dataset.ic===x[0];});if(t)t.click();};
      pk.appendChild(b);
    });
    c.parentNode.insertBefore(pk,c.nextSibling);
  }
  if(c&&pk){var ov=!!(c.querySelector('h2')&&/3 части|Музей ·/.test(c.querySelector('h2').textContent));pk.style.display=ov?'flex':'none';c.style.display=ov?'none':'';d.body.classList.toggle('ov',ov);}
}
window.attachMapIcons=function(d){
  if(d.__icons)return;d.__icons=1;
  var st=d.createElement('style');st.textContent=".veil{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity .6s ease;-webkit-backdrop-filter:blur(5px) saturate(.6);backdrop-filter:blur(5px) saturate(.6);background:rgba(234,230,220,.9);-webkit-mask-image:radial-gradient(ellipse 50% 44% at 50% 52%,transparent 52%,#000 92%);mask-image:radial-gradient(ellipse 50% 44% at 50% 52%,transparent 52%,#000 92%)}body.campus-view:not(.ov) .veil{opacity:1}.map-labels,.route-markers{z-index:2}.pick3{display:flex;gap:8px;margin:10px 12px 0}.pick3 button{flex:1;min-width:0;background:#232427;border:0;border-radius:22px;padding:10px 10px 14px;display:flex;flex-direction:column;align-items:flex-start;text-align:left;cursor:pointer;font-family:Inter,sans-serif;color:#fff}.pick3 .pim{width:100%;height:70px;border-radius:14px;background:#F4EFE6;display:flex;align-items:center;justify-content:center;margin-bottom:10px}.pick3 .pim img{width:84%;height:84%;object-fit:contain}.pick3 .pn{font-family:'DIN PT',Inter,sans-serif;font-weight:500;text-transform:uppercase;font-size:17px;line-height:1;white-space:nowrap}.pick3 .pk{font:400 11px Inter;color:#A9A49A;margin-top:4px}.pick3 .ps{font:500 11px Inter;color:#FF6B5E;margin-top:8px}.pick3 button:active{transform:scale(.97)}nav.campus-tabs button{display:flex!important;align-items:center;justify-content:center;gap:6px;--ln:#1C1C1E;--ac:#D72E2E;--tn:transparent}.bic,.lic{display:inline-flex;flex:none}.bic img{width:30px;height:30px;object-fit:contain;margin:-4px 0}.district-label{display:inline-flex!important;align-items:center;gap:4px;--ln:#1C1C1E;--ac:#D72E2E;--tn:rgba(255,255,255,.85)}.lic img{width:26px;height:26px;object-fit:contain;margin:-3px 0}section.campus-card{position:relative!important;min-height:0!important}.campus-card h2{padding-right:72px}.cic{position:absolute;right:16px;top:16px;width:64px;height:64px;border-radius:16px;background:#F4EFE6;align-items:center;justify-content:center;--ln:#1C1C1E;--ac:#D72E2E;--tn:#fff}.cic img{width:58px;height:58px;object-fit:contain}";d.head.appendChild(st);
  var t=0;deco(d);
  new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){deco(d)},30);}).observe(d.body,{subtree:true,childList:true,characterData:true});
};
})();
