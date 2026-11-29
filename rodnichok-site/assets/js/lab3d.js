/* =========================================================
   3D-лаборатория вкусов (Three.js)
   Стеклянная бутылка из LatheGeometry, жидкость, этикетка
   на CanvasTexture, пузырьки InstancedMesh, капли вокруг.
   Вызывается лениво, когда раздел подходит к экрану.
   ========================================================= */
window.createLab3D = function (canvas, opts) {
  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(opts.bg || '#0a3a8c');
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 100);
  camera.position.set(0, .2, 12.5);

  /* ---------- окружение для отражений стекла ---------- */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const sky = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'varying vec3 vP; void main(){ float h = normalize(vP).y; vec3 c = mix(vec3(.08,.1,.14), vec3(.95,.97,1.), smoothstep(-.3,.9,h)); gl_FragColor = vec4(c,1.); }'
  }));
  env.add(sky);
  const softbox = (w, h, x, y, z, ry, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); m.rotation.z += ry; env.add(m);
  };
  softbox(6, 14, -9, 2, 6, 0, 6); softbox(5, 12, 10, 1, 3, 0, 4); softbox(14, 3, 0, 12, 2, 0, 3); softbox(4, 10, 0, 0, -12, 0, 2);
  scene.environment = pmrem.fromScene(env, .03).texture;

  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(4, 6, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfe6ff, 2.5); rim.position.set(-5, 3, -4); scene.add(rim);

  /* ---------- бутылка ---------- */
  const root = new THREE.Group(); scene.add(root);
  const bottle = new THREE.Group(); bottle.position.y = -2.05; root.add(bottle);

  const P = [[0, 0], [.74, 0], [.84, .05], [.9, .18], [.92, .5], [.9, 2.2], [.92, 2.45], [.86, 2.7], [.66, 3.05], [.44, 3.38], [.34, 3.62], [.33, 3.98], [.38, 4.0], [.38, 4.08], [.33, 4.1]];
  const lathe = (pts, seg = 96) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg);

  // стекло без transmission: прозрачность через альфу, отражения через env.
  // Так жидкость внутри всегда видна, а рендер в разы легче.
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: .03, transparent: true, opacity: .14, depthWrite: false,
    envMapIntensity: 2.4, clearcoat: 1, clearcoatRoughness: .02, specularIntensity: 1, side: THREE.DoubleSide
  });
  const glass = new THREE.Mesh(lathe(P), glassMat); glass.renderOrder = 3;
  bottle.add(glass);

  // жидкость: тот же профиль чуть меньше, обрезан по уровню наполнения
  const fillY = 3.15;
  const inner = [];
  for (let i = 0; i < P.length; i++) {
    const [r, y] = P[i];
    const yy = Math.max(.07, y);
    if (yy > fillY) {
      const [r0, y0] = P[i - 1];
      const t = (fillY - y0) / (y - y0);
      inner.push([(r0 + (r - r0) * t) * .93, fillY]);
      break;
    }
    inner.push([r * .93, yy]);
  }
  inner.push([0, fillY]);
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: 0xcfeeff, roughness: .18, metalness: 0, clearcoat: .6, envMapIntensity: .6, transparent: true, opacity: .5, depthWrite: false,
    emissive: new THREE.Color(0x000000), emissiveIntensity: .45
  });
  const liquid = new THREE.Mesh(lathe(inner), liquidMat); liquid.renderOrder = 1;
  bottle.add(liquid);

  // мениск: светлое кольцо на поверхности жидкости
  const surface = new THREE.Mesh(new THREE.CircleGeometry(inner[inner.length - 2][0], 64), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transmission: .6, transparent: true, opacity: .5 }));
  surface.rotation.x = -Math.PI / 2; surface.position.y = fillY + .002; bottle.add(surface);

  // крышка с рёбрами
  const capMat = new THREE.MeshStandardMaterial({ color: 0x1f5fd0, roughness: .35, metalness: .1 });
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.41, .41, .46, 48, 1), capMat);
  cap.position.y = 4.28; bottle.add(cap);
  const ribs = new THREE.Mesh(new THREE.CylinderGeometry(.425, .425, .34, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0x000000, transparent: true, opacity: .18, wireframe: true }));
  ribs.position.y = 4.28; bottle.add(ribs);

  // этикетка
  const lc = document.createElement('canvas'); lc.width = 2048; lc.height = 640;
  const lctx = lc.getContext('2d');
  const labelTex = new THREE.CanvasTexture(lc);
  labelTex.colorSpace = THREE.SRGBColorSpace; labelTex.anisotropy = 8;
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(.935, .935, 1.32, 96, 1, true, Math.PI, Math.PI * 2),
    new THREE.MeshPhysicalMaterial({ map: labelTex, roughness: .35, clearcoat: .6, clearcoatRoughness: .2, transparent: true })
  );
  label.position.y = 1.32; bottle.add(label);

  const logo = new Image(); logo.src = opts.logo;
  function drawLabel(f) {
    const W = lc.width, H = lc.height;
    lctx.clearRect(0, 0, W, H);
    // фон-лента с волной сверху и снизу
    lctx.fillStyle = f.label;
    lctx.beginPath(); lctx.moveTo(0, 40);
    for (let x = 0; x <= W; x += 32) lctx.lineTo(x, 40 + Math.sin(x / 120) * 18);
    lctx.lineTo(W, H - 40);
    for (let x = W; x >= 0; x -= 32) lctx.lineTo(x, H - 40 + Math.sin(x / 140 + 1) * 18);
    lctx.closePath(); lctx.fill();
    // горы
    lctx.fillStyle = 'rgba(255,255,255,.16)';
    lctx.beginPath(); lctx.moveTo(560, H - 40); lctx.lineTo(820, 230); lctx.lineTo(930, 330); lctx.lineTo(1080, 170); lctx.lineTo(1300, 420); lctx.lineTo(1500, H - 40); lctx.fill();
    // логотип и тексты по центру (центр текстуры смотрит на камеру)
    const cx = W / 2;
    if (logo.complete && logo.naturalWidth) { const lw = 380, lh = lw / 2; lctx.drawImage(logo, cx - lw / 2, 70, lw, lh); }
    lctx.fillStyle = '#fff'; lctx.textAlign = 'center';
    lctx.font = '800 54px Unbounded, Arial Black, sans-serif';
    lctx.fillText(f.brand.toUpperCase(), cx, 330);
    let size = 120; lctx.font = `900 ${size}px Unbounded, Arial Black, sans-serif`;
    while (lctx.measureText(f.name.toUpperCase()).width > 760 && size > 50) { size -= 6; lctx.font = `900 ${size}px Unbounded, Arial Black, sans-serif`; }
    lctx.fillText(f.name.toUpperCase(), cx, 330 + size + 10);
    lctx.font = '700 40px Manrope, Arial, sans-serif'; lctx.globalAlpha = .85;
    lctx.fillText(f.volume, cx, H - 70); lctx.globalAlpha = 1;
    // задняя сторона: штрихкод-полосы
    lctx.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 26; i++) lctx.fillRect(1840 + i * 7, 250, i % 3 ? 3 : 5, 120);
    lctx.fillRect(40, 250, 180, 6); lctx.fillRect(40, 280, 140, 6); lctx.fillRect(40, 310, 160, 6);
    labelTex.needsUpdate = true;
  }
  logo.onload = () => current && drawLabel(current);

  /* ---------- пузырьки внутри ---------- */
  const N = 70;
  const bubbleGeo = new THREE.SphereGeometry(1, 10, 8);
  const bubbleMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, transparent: true, opacity: 0, envMapIntensity: 2.5, depthWrite: false });
  const bubbles = new THREE.InstancedMesh(bubbleGeo, bubbleMat, N); bubbles.renderOrder = 2; bottle.add(bubbles);
  const bData = Array.from({ length: N }, () => ({ a: Math.random() * 6.28, r: Math.random() * .7, y: Math.random() * 3, s: .015 + Math.random() * .035, v: .006 + Math.random() * .014 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v3 = new THREE.Vector3(), sc = new THREE.Vector3();

  /* ---------- капли вокруг бутылки ---------- */
  const DN = 14;
  const dropMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, transmission: 1, thickness: .4, ior: 1.33, envMapIntensity: 2.2, transparent: true });
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), dropMat, DN); scene.add(drops);
  const dData = Array.from({ length: DN }, (_, i) => {
    const a = (i / DN) * Math.PI * 2;
    return { a, r: 1.6 + Math.random() * 1.1, y: -1.8 + Math.random() * 3.8, s: .04 + Math.random() * .09, sp: .15 + Math.random() * .25, ph: Math.random() * 6 };
  });

  // мягкая тень
  const sh = document.createElement('canvas'); sh.width = sh.height = 128;
  const sctx = sh.getContext('2d'); const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); sctx.fillStyle = g; sctx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -2.08; scene.add(shadow);

  /* ---------- состояние и управление ---------- */
  const st = { spin: 0, drag: 0, vel: 0, tx: 0, ty: 0, mx: 0, my: 0, fizz: 0, scroll: 0, visible: true, quality: 1 };
  let current = null;

  const col = c => new THREE.Color(c);
  function setFlavor(f, instant) {
    current = f;
    const d = instant ? 0 : 1.1;
    const to = (target, c) => { const t = col(c); gsap.to(target, { r: t.r, g: t.g, b: t.b, duration: d, ease: 'power2.inOut' }); };
    to(scene.background, f.bg);
    to(liquidMat.color, f.liquid);
    to(liquidMat.emissive, f.liquid);
    to(capMat.color, f.cap);
    gsap.to(liquidMat, { opacity: f.clear ? (f.fizz ? .82 : .42) : .97, roughness: f.clear ? .12 : .35, duration: d });
    gsap.to(st, { fizz: f.fizz ? 1 : 0, duration: d });
    gsap.to(bubbleMat, { opacity: f.fizz ? .55 : (f.clear ? .25 : 0), duration: d });
    if (instant) { drawLabel(f); return; }
    // этикетка меняется, пока бутылка делает оборот
    gsap.to(st, { spin: st.spin + Math.PI * 2, duration: 1.4, ease: 'expo.inOut' });
    gsap.to(root.scale, { x: .92, y: .92, z: .92, duration: .35, ease: 'power2.in', yoyo: true, repeat: 1 });
    gsap.delayedCall(.55, () => drawLabel(f));
  }

  // перетаскивание
  let down = false, lastX = 0;
  canvas.addEventListener('pointerdown', e => { down = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    st.tx = ((e.clientX - r.left) / r.width - .5); st.ty = ((e.clientY - r.top) / r.height - .5);
    if (!down) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    st.vel = dx * .006; st.drag += dx * .01;
  });
  const up = () => { down = false; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', () => { st.tx = 0; st.ty = 0; });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75) * st.quality);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // на узком экране отодвигаем камеру, чтобы бутылка помещалась
    camera.position.z = w / h < .8 ? 15.5 : 12.5;
    camera.updateProjectionMatrix();
  }
  resize(); addEventListener('resize', resize);
  new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; }, { rootMargin: '100px' }).observe(canvas);

  const clock = new THREE.Clock();
  let acc = 0, n = 0;
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .05);
    if (!st.visible) return;
    acc += dt; n++;
    if (n === 30) { if (acc / n > .034 && st.quality > .5) { st.quality *= .8; resize(); } acc = 0; n = 0; }
    const t = clock.elapsedTime;
    st.vel *= .94; st.drag += st.vel;
    st.mx += (st.tx - st.mx) * .06; st.my += (st.ty - st.my) * .06;
    root.rotation.y = st.spin + st.drag + t * .25 + st.scroll * Math.PI * 1.5;
    root.rotation.z = -st.mx * .25 + Math.sin(t * .8) * .03;
    root.rotation.x = st.my * .2;
    root.position.y = Math.sin(t * 1.1) * .08;
    shadow.scale.setScalar(1 - Math.sin(t * 1.1) * .05);

    // пузырьки поднимаются
    for (let i = 0; i < N; i++) {
      const b = bData[i];
      b.y += b.v * (.4 + st.fizz * 1.6); b.a += .01;
      if (b.y > 3.05) { b.y = .1; b.r = Math.random() * .7; }
      const rr = b.r * Math.min(1, (3.1 - b.y) > .3 ? 1 : .6);
      v3.set(Math.cos(b.a) * rr, b.y, Math.sin(b.a) * rr);
      sc.setScalar(b.s * (.5 + st.fizz * .8));
      m4.compose(v3, q, sc); bubbles.setMatrixAt(i, m4);
    }
    bubbles.instanceMatrix.needsUpdate = true;

    // капли кружат вокруг
    for (let i = 0; i < DN; i++) {
      const d = dData[i];
      const a = d.a + t * d.sp * .3 + st.scroll * 2;
      v3.set(Math.cos(a) * d.r, d.y + Math.sin(t * d.sp + d.ph) * .25, Math.sin(a) * d.r * .6 - .5);
      sc.set(d.s, d.s * 1.15, d.s);
      m4.compose(v3, q, sc); drops.setMatrixAt(i, m4);
    }
    drops.instanceMatrix.needsUpdate = true;

    renderer.render(scene, camera);
  }
  frame();

  return {
    setFlavor, setScroll: p => { st.scroll = p; },
    nudge: v => { st.vel += v; }
  };
};
