/* 3D-рассказ об экспонате: модель на весь блок, главы переводят камеру к деталям, метки подписывают детали.
   Конфиг — JSON в data-cfg у .s3d: {glb, hide:[], chapters:[{a:'overview|wheels|rods|chimney|cab|tender|front|roof|bogie', t, h, p}]} */
(function () {
  const T = window.T3; if (!T) return; const { THREE, GLTFLoader, OrbitControls, RoomEnvironment } = T;
  const MOURL = new URL('meshopt_decoder.module.js', (document.currentScript && document.currentScript.src) || location.href).href;
  const withMO = fn => import(MOURL).then(m => m.M.ready.then(() => { const l = new GLTFLoader(); l.setMeshoptDecoder(m.M); fn(l); })).catch(() => fn(new GLTFLoader()));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  document.querySelectorAll('.s3d').forEach(init);
  function init(box) {
    const cfg = JSON.parse(box.dataset.cfg), stage = box.querySelector('.s3d-stage'), load = box.querySelector('.s3d-load');
    const list = box.querySelector('.s3d-list'), card = box.querySelector('.s3d-card'), pin = box.querySelector('.s3d-pin');
    const prog = box.querySelector('.s3d-prog');
    list.innerHTML = cfg.chapters.map((c, i) => `<button type="button" data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${c.t}</span></button>`).join('');
    let started = false;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !started) { started = true; start(); io.disconnect(); } }), { rootMargin: '300px' });
    io.observe(box);
    function start() {
      const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
      r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
      stage.prepend(r.domElement);
      const scene = new THREE.Scene();
      scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
      const cam = new THREE.PerspectiveCamera(28, 1, .05, 400);
      const key = new THREE.DirectionalLight(0xfff1de, 2.4); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02;
      const rim = new THREE.DirectionalLight(0xcfe0ff, 2.2), fill = new THREE.HemisphereLight(0xf3e6d2, 0x1a1c20, .55);
      scene.add(key, key.target, rim, fill);
      const ctr = new OrbitControls(cam, r.domElement); ctr.enableDamping = true; ctr.dampingFactor = .08; ctr.enablePan = false; ctr.maxPolarAngle = Math.PI * .49;
      function size() { const w = stage.clientWidth, h = stage.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, -w * (w > 700 ? .09 : 0), h * (w > 700 ? .03 : .06), w, h); cam.updateProjectionMatrix(); }
      addEventListener('resize', size); size();
      const A = {}; let L = new THREE.Vector3(0, 0, 1), S = new THREE.Vector3(1, 0, 0), U = new THREE.Vector3(0, 1, 0), len = 20, ready = false;
      const onErr = () => { load.textContent = 'Модель не загрузилась'; };
      const loadGLB = (url, ok) => { if (!/\.js$/.test(url)) return withMO(l => l.load(url, ok, undefined, onErr));
        const k = url.split('/').pop().replace(/\.glb\.js$/, ''), sc = document.createElement('script'); sc.src = url; sc.onerror = onErr;
        sc.onload = () => { const s = atob(window.GLB64[k]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); withMO(l => l.parse(u.buffer, '', ok, onErr)); }; document.head.appendChild(sc); };
      loadGLB(cfg.glb, g => {
        const m = g.scene; scene.add(m);
        m.traverse(o => { if (cfg.hide && cfg.hide.some(h => o.name.startsWith(h))) o.visible = false; if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
        m.updateMatrixWorld(true);
        const vis = new THREE.Box3(); m.traverse(o => { if (o.isMesh && o.visible && isShown(o)) vis.expandByObject(o); });
        const sz = vis.getSize(new THREE.Vector3()), c = vis.getCenter(new THREE.Vector3());
        const along = sz.z >= sz.x ? 'z' : 'x'; len = Math.max(sz.x, sz.z);
        const byName = p => { const b = new THREE.Box3(); let n = 0; m.traverse(o => { if (o.isMesh && o.visible && p(nameOf(o))) { b.expandByObject(o); n++; } }); return n ? b : null; };
        const body = byName(n => /Locomotive_body|^Body_/.test(n)) || vis, tender = byName(n => /^Tender/.test(n));
        // перёд: в сторону от тендера, иначе +Z (у моделей Codex перёд смотрит в −Y Blender)
        const bc = body.getCenter(new THREE.Vector3()); let sign = 1;
        if (tender) { const tc = tender.getCenter(new THREE.Vector3()); sign = Math.sign(bc[along] - tc[along]) || 1; }
        L = along === 'z' ? new THREE.Vector3(0, 0, sign) : new THREE.Vector3(sign, 0, 0); S = new THREE.Vector3().crossVectors(U, L).normalize();
        const bmin = body.min[along], bmax = body.max[along], front = sign > 0 ? bmax : bmin, rear = sign > 0 ? bmin : bmax, bl = bmax - bmin;
        const at = (v, y) => { const p = c.clone(); p[along] = v; p.y = y; return p; };
        // колёса: самые большие — ведущие
        const wheels = []; m.traverse(o => { if (o.visible && /^Wheel/.test(nameOf(o)) && o.isMesh) { const b = new THREE.Box3().setFromObject(o); wheels.push({ b, d: b.getSize(new THREE.Vector3()).y }); } });
        const dmax = wheels.reduce((a, w) => Math.max(a, w.d), 0), drv = new THREE.Box3(); wheels.filter(w => w.d > dmax * .85).forEach(w => drv.union(w.b));
        const rods = byName(n => /rod/i.test(n));
        A.overview = { t: c.clone(), y: vis.max.y };
        A.wheels = { t: drv.isEmpty() ? at(c[along], .6) : drv.getCenter(new THREE.Vector3()), side: true };
        A.rods = { t: rods ? rods.getCenter(new THREE.Vector3()) : A.wheels.t, side: true };
        A.chimney = { t: at(front - sign * bl * .14, body.max.y * .97) };
        A.cab = { t: at(rear + sign * bl * .1, body.max.y * .86) };
        A.tender = { t: tender ? (p => (p.y = tender.max.y * .95, p))(tender.getCenter(new THREE.Vector3())) : at(rear, body.max.y) };
        A.front = { t: at(front, body.min.y + (body.max.y - body.min.y) * .62) };
        A.roof = { t: at(c[along], body.max.y) };
        const fw = wheels.length ? wheels.reduce((a, w) => (sign * w.b.getCenter(new THREE.Vector3())[along] > sign * a.b.getCenter(new THREE.Vector3())[along] ? w : a)) : null;
        A.bogie = { t: fw ? fw.b.getCenter(new THREE.Vector3()) : at(front, .6), side: true };
        // путь и тень
        const ground = new THREE.Mesh(new THREE.PlaneGeometry(len * 6, len * 6), new THREE.ShadowMaterial({ opacity: .35 })); ground.rotation.x = -Math.PI / 2; ground.position.y = vis.min.y; ground.receiveShadow = true; scene.add(ground);
        const tr = new THREE.Group(), rm = new THREE.MeshStandardMaterial({ color: 0x9a9690, metalness: .8, roughness: .35 }), sm = new THREE.MeshStandardMaterial({ color: 0x3a3631, roughness: .9 });
        const TL = len * 3.2;
        for (const s of [-.76, .76]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(.07, .16, TL), rm); rail.position.set(s, vis.min.y - .08, 0); rail.receiveShadow = true; tr.add(rail); }
        const sg = new THREE.BoxGeometry(2.6, .14, .26); for (let z = -TL / 2; z < TL / 2; z += .55) { const sl = new THREE.Mesh(sg, sm); sl.position.set(0, vis.min.y - .22, z); sl.receiveShadow = true; tr.add(sl); }
        if (along === 'x') tr.rotation.y = Math.PI / 2; tr.position[along === 'z' ? 'x' : 'z'] = c[along === 'z' ? 'x' : 'z']; scene.add(tr);
        key.position.copy(c).add(S.clone().multiplyScalar(len * .6)).add(L.clone().multiplyScalar(len * .5)).add(new THREE.Vector3(0, len * .9, 0)); key.target.position.copy(c);
        const sc = key.shadow.camera; sc.left = sc.bottom = -len * .8; sc.right = sc.top = len * .8; sc.near = .5; sc.far = len * 4; sc.updateProjectionMatrix();
        rim.position.copy(c).add(S.clone().multiplyScalar(-len)).add(L.clone().multiplyScalar(-len * .4)).add(new THREE.Vector3(0, len * .5, 0));
        ready = true; load.hidden = true; go(0, true); box.classList.add('ready');
      });
      function nameOf(o) { let n = o.name, p = o; while (p && !/^(Wheel|Connecting|Coupling|Locomotive_body|Tender|Body_|Turntable)/.test(n)) { p = p.parent; n = p ? p.name : o.name; } return n || ''; }
      function isShown(o) { let p = o; while (p) { if (!p.visible) return false; p = p.parent; } return true; }
      // главы
      const POSE = {
        overview: [.8, .36, .6, 1.32], wheels: [1, .16, .22, .6], rods: [1, .22, -.12, .56], chimney: [.6, .6, .75, .62],
        cab: [.95, .4, -.45, .62], tender: [.75, .62, -.7, .7], front: [.6, .3, 1, .72], roof: [.75, .85, .3, .8], bogie: [1, .22, .5, .6] };
      let cur = -1, tw = null, auto = null;
      function pose(a) { const p = POSE[a] || POSE.overview, t = A[a] || A.overview; const d = S.clone().multiplyScalar(p[0]).add(new THREE.Vector3(0, p[1], 0)).add(L.clone().multiplyScalar(p[2])).normalize();
        const af = cam.aspect < 1 ? 1.75 : 1; return { tgt: t.t.clone(), pos: t.t.clone().add(d.multiplyScalar(len * p[3] * af)) }; }
      function go(i, now) {
        if (!ready) return; cur = (i + cfg.chapters.length) % cfg.chapters.length; const ch = cfg.chapters[cur], p = pose(ch.a);
        [...list.children].forEach((b, j) => b.classList.toggle('on', j === cur));
        prog.style.width = ((cur + 1) / cfg.chapters.length * 100) + '%';
        card.classList.remove('in'); void card.offsetWidth;
        card.innerHTML = `<div class="k">${String(cur + 1).padStart(2, '0')} / ${String(cfg.chapters.length).padStart(2, '0')} · ${ch.t}</div><h3>${ch.h}</h3><p>${ch.p}</p>`; card.classList.add('in');
        pin.dataset.label = ch.pin || ''; pin.querySelector('span').textContent = ch.pin || ''; pin.style.opacity = 0;
        if (now) { cam.position.copy(p.pos); ctr.target.copy(p.tgt); ctr.update(); pin.style.opacity = ch.pin ? 1 : 0; return; }
        tw = { t0: performance.now(), dur: 1400, fp: cam.position.clone(), ft: ctr.target.clone(), p, pin: !!ch.pin };
      }
      list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop(); go(+b.dataset.i); } });
      box.querySelector('.s3d-next').onclick = () => { stop(); go(cur + 1); };
      box.querySelector('.s3d-prev').onclick = () => { stop(); go(cur - 1); };
      const pl = box.querySelector('.s3d-play');
      function stop() { clearInterval(auto); auto = null; pl.classList.remove('on'); }
      pl.onclick = () => { if (auto) return stop(); pl.classList.add('on'); go(cur + 1); auto = setInterval(() => go(cur + 1), 4200); };
      r.domElement.addEventListener('pointerdown', () => { stop(); tw = null; });
      const v = new THREE.Vector3();
      r.setAnimationLoop(now => {
        if (tw) { const k = Math.min(1, (now - tw.t0) / tw.dur), e = ease(k); cam.position.lerpVectors(tw.fp, tw.p.pos, e); ctr.target.lerpVectors(tw.ft, tw.p.tgt, e); if (k >= 1) { pin.style.opacity = tw.pin ? 1 : 0; tw = null; } }
        ctr.update(); r.render(scene, cam);
        if (ready && cur >= 0) { v.copy(ctr.target).project(cam); pin.style.transform = `translate(${(v.x * .5 + .5) * stage.clientWidth}px,${(-v.y * .5 + .5) * stage.clientHeight}px)`; }
      });
    }
  }
})();
