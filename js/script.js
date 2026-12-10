document.addEventListener('DOMContentLoaded', () => {
 const reduzir = false;

  /* Partículas */
  const caixa = document.getElementById('particulas');
  const cores = ['#f783ac', '#ffd8a8', '#fff', '#d6336c', '#d0bfff'];
  if (caixa) {
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('span');
      const t = 6 + Math.random() * 18;
      p.className = 'particula';
      p.dataset.prof = (0.3 + Math.random() * 1.2).toFixed(2);
      p.style.cssText = `width:${t}px;height:${t}px;left:${Math.random() * 100}%;top:${40 + Math.random() * 70}%;background:${cores[i % 5]};animation-duration:${14 + Math.random() * 20}s;animation-delay:${-Math.random() * 20}s`;
      caixa.appendChild(p);
    }
  }

  /* Bolo 3D */
  const el = document.getElementById('bolo3d');
  if (el && window.THREE) {
    try {
      const largura = Math.max(el.clientWidth, 200);
      const altura = Math.max(el.clientHeight, 300);

      const cena = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(36, largura / altura, 0.1, 100);
      cam.position.set(0, 2.6, 9);
      cam.lookAt(0, 0.2, 0);

      const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      render.setPixelRatio(Math.min(devicePixelRatio, 2));
      render.setSize(largura, altura);
      el.appendChild(render.domElement);

      const reserva = el.querySelector('.bolo-fallback');
      if (reserva) reserva.remove();

      cena.add(new THREE.HemisphereLight(0xffffff, 0xffc2d6, 0.75));
      const sol = new THREE.DirectionalLight(0xffffff, 0.8);
      sol.position.set(4, 8, 6);
      cena.add(sol);
      const rosa = new THREE.PointLight(0xff8fb8, 0.8, 25);
      rosa.position.set(-5, 2, 4);
      cena.add(rosa);

      const bolo = new THREE.Group();
      const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.03 });
      const bri = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 0.12 });
      const add = (g, m, x, y, z) => {
        const o = new THREE.Mesh(g, m);
        o.position.set(x, y, z);
        bolo.add(o);
        return o;
      };

      add(new THREE.CylinderGeometry(2.7, 2.7, 0.14, 64), bri(0xffffff), 0, -1.6, 0);
      [
        [1.9, 1.0, -1.0, 0xf783ac, 0xfff6ea],
        [1.4, 0.9, -0.05, 0xfff1dc, 0xff8fb8],
        [0.95, 0.8, 0.8, 0xd6336c, 0xfff6ea]
      ].forEach(([r, h, y, massa, gla]) => {
        add(new THREE.CylinderGeometry(r, r, h, 64), mat(massa), 0, y, 0);
        const topo = y + h / 2;
        add(new THREE.CylinderGeometry(r + 0.03, r + 0.03, 0.1, 64), bri(gla), 0, topo + 0.03, 0);
        add(new THREE.TorusGeometry(r + 0.03, 0.07, 16, 64), bri(gla), 0, topo + 0.03, 0).rotation.x = Math.PI / 2;
        const n = Math.round(r * 8);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2 + Math.random() * 0.25;
          const L = 0.18 + Math.random() * 0.38;
          const x = Math.cos(a) * (r + 0.03);
          const z = Math.sin(a) * (r + 0.03);
          add(new THREE.CylinderGeometry(0.07, 0.07, L, 12), bri(gla), x, topo - L / 2, z);
          add(new THREE.SphereGeometry(0.07, 12, 12), bri(gla), x, topo - L, z);
        }
      });

      for (let i = 0; i < 22; i++) {
        const a = (i / 22) * Math.PI * 2;
        add(new THREE.SphereGeometry(0.12, 20, 20), bri(i % 2 ? 0xf2c14e : 0xc9a7ff), Math.cos(a) * 1.98, -1.38, Math.sin(a) * 1.98);
      }

      add(new THREE.SphereGeometry(0.3, 32, 32), bri(0xc2185b), 0, 1.58, 0);
      add(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8), mat(0x6bc285), 0.12, 2.0, 0).rotation.z = -0.4;
      add(new THREE.SphereGeometry(0.16, 16, 16), bri(0x6bc285), 0.3, 2.22, 0).scale.set(1.8, 0.45, 1);
      cena.add(bolo);

      let ax = 0;
      let ay = 0;
      let giro = 0;
      addEventListener('mousemove', (e) => {
        ax = (e.clientY / innerHeight - 0.5) * 0.4;
        ay = (e.clientX / innerWidth - 0.5) * 1.2;
      });

      const rel = new THREE.Clock();
      (function animar() {
        requestAnimationFrame(animar);
        if (!reduzir) {
          giro += 0.006;
          bolo.position.y = 0.1 + Math.sin(rel.getElapsedTime() * 1.4) * 0.1;
        }
        bolo.rotation.y = giro + ay * 0.6;
        bolo.rotation.x += (ax - bolo.rotation.x) * 0.06;
        render.render(cena, cam);
      })();

      const ajustarTamanho = () => {
        const w = Math.max(el.clientWidth, 200);
        const h = Math.max(el.clientHeight, 300);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        render.setSize(w, h);
      };
      ajustarTamanho();
      addEventListener('resize', ajustarTamanho);
    } catch (e) {
      console.warn('3D indisponível, mantendo a foto:', e);
    }
  }

  /* GSAP: entrada do hero, esferas e parallax */
  if (!window.gsap || reduzir) return;

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.banner-texto > *', { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, clearProps: 'all' })
    .from('#bolo3d', { scale: 0.85, opacity: 0, duration: 1, clearProps: 'all' }, '-=0.7')
    .from('.orbe', { scale: 0, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(2)', clearProps: 'opacity,scale' }, '-=0.6');

  document.querySelectorAll('.orbe').forEach((o, i) => {
    gsap.to(o, {
      y: i % 2 ? -14 : 14,
      duration: 2.6 + i * 0.5,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    });
  });

  const set = [...document.querySelectorAll('.hero-visual [data-prof]')].map((c) => ({
    p: parseFloat(c.dataset.prof),
    x: gsap.quickTo(c, 'xPercent', { duration: 0.8, ease: 'power3.out' }),
    y: gsap.quickTo(c, 'yPercent', { duration: 0.8, ease: 'power3.out' })
  }));

  addEventListener('mousemove', (e) => {
    const nx = e.clientX / innerWidth - 0.5;
    const ny = e.clientY / innerHeight - 0.5;
    set.forEach((s) => {
      s.x(nx * s.p * 8);
      s.y(ny * s.p * 8);
    });
    if (caixa) {
      caixa.querySelectorAll('.particula').forEach((p) => {
        gsap.to(p, {
          x: nx * 30 * p.dataset.prof,
          y: ny * 30 * p.dataset.prof,
          duration: 0.8,
          overwrite: 'auto'
        });
      });
    }
  });

  const hv = document.querySelector('.hero-visual');
  addEventListener('scroll', () => {
    const s = Math.min(scrollY, 700);
    if (hv) hv.style.transform = `translateY(${-s * 0.06}px)`;
    gsap.set('.orbe-1,.orbe-3', { marginTop: -s * 0.18 });
    gsap.set('.orbe-2,.orbe-4', { marginTop: -s * 0.08 });
  }, { passive: true });
});
