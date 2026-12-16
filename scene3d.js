(() => {
  const host = document.querySelector('.hero-art');
  const canvas = document.querySelector('.orb-canvas');
  const T = window.THREE;
  if (!host || !canvas || !T) return; // CSS orb remains as a graceful fallback.

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frozen = reducedMotion || new URLSearchParams(location.search).has('screenshot') ||
    new URLSearchParams(location.search).has('reducedMotion');

  try {
    const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.3 : 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(37, host.clientWidth / host.clientHeight, 0.1, 40);
    camera.position.set(0, 0, 5.2);
    scene.add(new T.HemisphereLight(0xded4ff, 0x171020, 1.6));

    const key = new T.PointLight(0xffe4bf, 42, 16, 1.65);
    key.position.set(-3.2, 3.3, 4.2);
    scene.add(key);
    const violetRim = new T.PointLight(0x9c72ff, 34, 13, 1.8);
    violetRim.position.set(3.1, 1.2, -2.4);
    scene.add(violetRim);
    const limeRim = new T.PointLight(0xd8ff8a, 11, 10, 2);
    limeRim.position.set(-2, -2.8, 1.5);
    scene.add(limeRim);

    // Generate a subtle equirectangular mineral texture locally; no image upload or API key.
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 1536;
    textureCanvas.height = 768;
    const ctx = textureCanvas.getContext('2d');
    const base = ctx.createLinearGradient(0, 0, textureCanvas.width, textureCanvas.height);
    base.addColorStop(0, '#dbc5ff');
    base.addColorStop(0.22, '#7652a8');
    base.addColorStop(0.53, '#292038');
    base.addColorStop(0.78, '#604582');
    base.addColorStop(1, '#c39ad6');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
    const band = ctx.createLinearGradient(0, 130, 0, 550);
    band.addColorStop(0, 'rgba(255,239,220,0)');
    band.addColorStop(0.48, 'rgba(202,173,245,.21)');
    band.addColorStop(1, 'rgba(28,18,43,0)');
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
    let seed = 49271;
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 17500; i++) {
      const x = random() * textureCanvas.width;
      const y = random() * textureCanvas.height;
      const radius = 0.35 + random() * 2.2;
      ctx.beginPath();
      ctx.ellipse(x, y, radius * (1 + random() * 2.6), radius, random() * Math.PI, 0, Math.PI * 2);
      ctx.fillStyle = random() > 0.48 ? 'rgba(255,229,255,.105)' : 'rgba(17,10,27,.115)';
      ctx.fill();
    }
    const surface = new T.CanvasTexture(textureCanvas);
    surface.colorSpace = T.SRGBColorSpace;
    surface.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const sculpture = new T.Group();
    scene.add(sculpture);
    const sphere = new T.Mesh(
      new T.SphereGeometry(1.12, 112, 88),
      new T.MeshPhysicalMaterial({
        map: surface, bumpMap: surface, bumpScale: 0.018,
        color: 0xf4edff, metalness: 0.42, roughness: 0.23,
        clearcoat: 1, clearcoatRoughness: 0.12,
        iridescence: 0.72, iridescenceIOR: 1.28,
        iridescenceThicknessRange: [120, 480]
      })
    );
    sculpture.add(sphere);

    const atmosphere = new T.Mesh(
      new T.SphereGeometry(1.19, 64, 48),
      new T.MeshBasicMaterial({ color: 0xa77aff, side: T.BackSide, transparent: true, opacity: 0.11 })
    );
    sculpture.add(atmosphere);

    const ringOne = new T.Mesh(
      new T.TorusGeometry(1.57, 0.009, 12, 220),
      new T.MeshStandardMaterial({ color: 0xd8c9ff, metalness: 0.85, roughness: 0.2, emissive: 0x3b2664, emissiveIntensity: 0.3 })
    );
    ringOne.rotation.set(1.02, 0.1, -0.42);
    ringOne.scale.set(1, 0.76, 1);
    sculpture.add(ringOne);

    const ringTwo = new T.Mesh(
      new T.TorusGeometry(1.76, 0.0035, 8, 220),
      new T.MeshBasicMaterial({ color: 0xd8ff75, transparent: true, opacity: 0.78 })
    );
    ringTwo.rotation.set(0.58, 0.94, 0.75);
    ringTwo.scale.set(1, 0.7, 1);
    sculpture.add(ringTwo);

    const beadGeometry = new T.SphereGeometry(0.022, 16, 12);
    const beadMaterial = new T.MeshStandardMaterial({ color: 0xe4ffad, emissive: 0xb7ff4b, emissiveIntensity: 2.2, metalness: 0.1, roughness: 0.23 });
    for (let i = 0; i < 3; i++) {
      const bead = new T.Mesh(beadGeometry, beadMaterial);
      const angle = i * Math.PI * 2 / 3 + 0.25;
      bead.position.set(Math.cos(angle) * 1.76, Math.sin(angle) * 1.22, Math.sin(angle * 1.4) * 0.18);
      sculpture.add(bead);
    }

    const dustGeometry = new T.BufferGeometry();
    const dustPositions = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      dustPositions[i * 3] = (random() - 0.5) * 4.8;
      dustPositions[i * 3 + 1] = (random() - 0.5) * 4.2;
      dustPositions[i * 3 + 2] = (random() - 0.5) * 2.4 - 0.7;
    }
    dustGeometry.setAttribute('position', new T.BufferAttribute(dustPositions, 3));
    const dust = new T.Points(dustGeometry, new T.PointsMaterial({ color: 0xd7c9f4, size: 0.012, transparent: true, opacity: 0.64, sizeAttenuation: true }));
    scene.add(dust);

    let aimX = 0;
    let aimY = 0;
    let inside = true;
    let frameId = 0;
    host.addEventListener('pointermove', (event) => {
      const rect = host.getBoundingClientRect();
      aimX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.72;
      aimY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.42;
    }, { passive: true });
    host.addEventListener('pointerleave', () => { aimX = 0; aimY = 0; }, { passive: true });

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    new IntersectionObserver(([entry]) => {
      inside = entry.isIntersecting;
      if (inside && !frameId) frameId = requestAnimationFrame(draw);
    }, { threshold: 0.02 }).observe(host);

    let time = 0;
    function draw() {
      frameId = 0;
      if (!inside || document.hidden) return;
      if (!frozen) {
        time += 0.006;
        sculpture.rotation.y += (aimX + time * 0.24 - sculpture.rotation.y) * 0.026;
        sculpture.rotation.x += (aimY - sculpture.rotation.x) * 0.026;
        ringTwo.rotation.z += 0.0018;
        dust.rotation.y -= 0.00045;
      }
      renderer.render(scene, camera);
      if (!frozen) frameId = requestAnimationFrame(draw);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && inside && !frameId) frameId = requestAnimationFrame(draw);
    });

    host.classList.add('webgl-active');
    draw();
  } catch (error) {
    console.warn('3D scene unavailable; showing the CSS fallback.', error);
  }
})();
