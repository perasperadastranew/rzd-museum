import{l as v,e as p,j as m,o as d,a as y,az as C,ap as w,C as S}from"./GLTFLoader-BDbjnucl.js";const z=new Map([["Vagon_pas (4)",7],["Teplovoz (5)",8],["Electrovoz (10)",9],["Vagon_pas (1)",10],["Parovoz (7)",11],["Parovoz (5)",13],["Parovoz (15)",14],["exp_nd5 (1)",16],["Teplovoz (4)",18],["Electrovoz (2)",20],["Teplovoz (1)",21],["exp_134 (1)",22]]),j=new Set([11,14,18,20]),t=s=>"vec3("+new m(s).toArray().map(i=>i.toFixed(5)).join(",")+")",b=6574410,u=3561807,_=new Map([[8,[b,8930097]],[9,[u,5476247]],[18,[b,10827052]],[20,[u,3498820]],[21,[b,14208946]]]);function $(s,i){const f=[];function o(e,n,c,r,h){const P=new m(n),x=new Float32Array(e.attributes.position.count*3);for(let g=0;g<x.length;g+=3)P.toArray(x,g);e.setAttribute("color",new w(x,3)),f.push(e.translate(c,r,h))}const a=(e,n)=>new S(e,e,n,16).rotateZ(Math.PI/2);if(i===16)for(const e of[.21,1.72])for(const n of[-1.61,.87])o(a(.31,.17),2699310,e,.31,n),o(a(.15,.19),9212296,e,.31,n);else{o(new d(.22,2.38,2.46),10301482,8.35,2.4,0),o(new d(.24,.17,2.49),13354158,8.36,2.07,0),o(new d(.2,.44,2.4),11949879,8.35,1.13,0);for(const e of[-1,1]){o(new d(.09,.76,1.15),3292472,8.47,3.04,e*.585),o(new d(.1,.65,1.05),5795953,8.48,3.04,e*.585);for(const n of[-.16,.16]){const c=e*.82+n;o(a(.14,.11),12893609,8.49,1.78,c),o(a(.097,.12),5327684,8.51,1.78,c)}}o(a(.19,.12),12171175,8.47,2.42,0),o(a(.14,.14),4541511,8.48,2.42,0)}const l=new y(C(f),new v({vertexColors:!0,roughness:.65}));l.castShadow=l.receiveShadow=!0,s.add(l);for(const e of f)e.dispose()}function A(s,i){if(i===15){const e=s.material.clone();e.onBeforeCompile=r=>{r.vertexShader=`varying vec3 jacketPos;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 jacketPos=position;`),r.fragmentShader=`varying vec3 jacketPos;
`+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          if (distance(diffuseColor.rgb,${t(3698490)})<.006) {
            float barrel=smoothstep(-3.85,-3.48,jacketPos.x)*(1.-smoothstep(3.50,3.83,jacketPos.x));
            barrel*=smoothstep(3.18,3.55,jacketPos.y);
            float flank=abs(jacketPos.z);
            float windowLight=1.-smoothstep(.055,.41,abs(flank-.72));
            diffuseColor.rgb=mix(diffuseColor.rgb,${t(9480040)},barrel*windowLight*.66);
          }
        `)},e.customProgramCacheKey=()=>"p36-jacket",s.material=e;const n=s.children.find(r=>r.userData.stockFamily==="tender");if(!n)return;const c=n.material.clone();c.roughness=.91,c.metalness=.055,c.onBeforeCompile=r=>{r.vertexShader=`varying vec3 tenderPos;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 tenderPos=position;`),r.fragmentShader=`varying vec3 tenderPos;
`+r.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          if (abs(tenderPos.z)>1.30 && tenderPos.y>1.10 && tenderPos.y<3.36) {
            diffuseColor.rgb=${t(3431740)};
            if (tenderPos.y>2.42 && tenderPos.y<2.66) diffuseColor.rgb=${t(11350575)};
          }
        `)},c.customProgramCacheKey=()=>"p36-tender",n.material=c;return}const f=_.get(i);if(!f&&i!==16)return;const o=i===16,a=o?new v({roughness:.72,metalness:.08,side:p}):s.material.clone();let l;o?l=`
      if (exhibitPos.z < 1.55) {
        diffuseColor.rgb = ${t(14996664)};
        if (exhibitPos.y > 1.04) diffuseColor.rgb = ${t(2644305)};
        if (exhibitPos.y > 1.18 && exhibitPos.y < 1.49)
          diffuseColor.rgb = ${t(4085080)};
        if (exhibitPos.y < .30) diffuseColor.rgb = ${t(3685433)};
      } else {
        diffuseColor.rgb = ${t(4804169)};
        if (exhibitPos.y > 2.58) {
          float band = step(.5, fract((exhibitPos.y - 2.58) / .95));
          diffuseColor.rgb = mix(${t(15194555)}, ${t(10762546)}, band);
        }
      }`:l=`if (distance(diffuseColor.rgb, ${t(f[0])}) < .006) {
      diffuseColor.rgb = ${t(f[1])};
      ${i===18?`if (exhibitPos.y > 1.76 && exhibitPos.y < 2.10) diffuseColor.rgb = ${t(15194301)};`:""}
      ${i===21?`if (exhibitPos.y > 1.73 && exhibitPos.y < 2.04) diffuseColor.rgb = ${t(3432322)};`:""}
    }`,a.onBeforeCompile=e=>{e.vertexShader=`varying vec3 exhibitPos;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
exhibitPos = position;`),e.fragmentShader=`varying vec3 exhibitPos;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+l)},a.customProgramCacheKey=()=>"verified-exhibit-"+i,s.material=a,(o||i===18)&&$(s,i)}const B="/rzd-museum/guide/put/assets/gallery-stock-B_anYSqV.glb";export{j as c,A as p,B as s,z as v};
