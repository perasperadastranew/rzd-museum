(function(){
var NAV=window.NAV||[];
function go(t){
  if(parent!==window&&parent.appGo){parent.appGo(t);return;}
  if(t==='back'){history.back();return;}
  location.href=t+'.html';
}
function toast(msg){
  if(parent!==window&&parent.appToast){parent.appToast(msg);return;}
}
function norm(s){return (s||'').replace(/\s+/g,' ').trim().toLowerCase();}
function ownText(e){var s='';for(var n of e.childNodes){if(n.nodeType===3)s+=n.nodeValue+' ';}return norm(s);}
function leaves(txt){
  txt=norm(txt);var out=[];
  for(var e of document.body.querySelectorAll('*')){
    if(/^(SCRIPT|STYLE|SVG)$/i.test(e.tagName))continue;
    var t=ownText(e)||norm(e.getAttribute('alt')||'');
    if(t&&t.indexOf(txt)>=0)out.push(e);
  }
  if(!out.length){ // text split across inline children
    for(var e of document.body.querySelectorAll('*')){
      if(/^(SCRIPT|STYLE)$/i.test(e.tagName))continue;
      if(norm(e.textContent).indexOf(txt)>=0&&![].some.call(e.children,function(c){return norm(c.textContent).indexOf(txt)>=0;}))out.push(e);
    }
  }
  return out;
}
function bind(el,to){
  if(!el||el.__nav)return;el.__nav=1;el.style.cursor='pointer';
  el.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();go(to);},true);
}
function corner(side){
  var best=null;
  for(var e of document.body.querySelectorAll('a,button,div,span')){
    var r=e.getBoundingClientRect();
    if(r.top<0||r.top>150||r.width<24||r.width>64||r.height<24||r.height>64)continue;
    if(side==='left'?r.left>80:r.right<310)continue;
    var tx=norm(e.textContent);if(tx.length>2||(!tx&&!e.querySelector('svg,img')))continue;
    var a=r.width*r.height; if(!best||a>best.a)best={e:e,a:a};
  }
  return best&&best.e;
}
function apply(){
  var miss=[];
  NAV.forEach(function(r){
    if(r.corner){var c=corner(r.corner);c?bind(c,r.to):miss.push('corner '+r.corner);return;}
    if(r.sel){var ns=document.querySelectorAll(r.sel);ns.length?[].forEach.call(ns,function(n){bind(n,r.to)}):miss.push(r.sel);return;}
    var ls=leaves(r.t);if(!ls.length){miss.push(r.t);return;}
    var pick=r.all?ls:[ls[r.n||0]];
    pick.forEach(function(el){
      if(!el)return;
      var a=el.closest('a,button,nav a');
      if(r.up!=null){a=el;for(var i=0;i<r.up;i++)a=a.parentElement;}
      bind(a||el,r.to);
    });
  });
  // tab bar + any remaining dead links
  [].forEach.call(document.querySelectorAll('[data-go]'),function(a){bind(a,a.getAttribute('data-go'));});
  [].forEach.call(document.querySelectorAll('a[href="#"]'),function(a){
    if(a.__nav)return;a.__nav=1;
    a.addEventListener('click',function(ev){ev.preventDefault();toast('В прототипе этот экран пока не собран');});
  });
  window.__navMiss=miss;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(apply,60)});else setTimeout(apply,60);
})();
