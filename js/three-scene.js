/**
 * YSN Works — Adaptive Three.js 3D Ambient Shapes (Zero Particles, Zero Grid)
 * Features:
 * - Sculpted 3D geometric shapes (faceted crystals, crimson rings, octahedra)
 * - Section-by-section upward vertical travel & parallax tied to scroll position
 * - Graceful WebGL unavailable fallback (#webglFallback)
 * - Tab visibility pause & reduced-motion support
 */
(function () {
  'use strict';

  function initThreeScene() {
    var canvas = document.getElementById('webglCanvas');
    var fallback = document.getElementById('webglFallback');
    var utils = window.YSN.utils;

    function activateFallback() {
      if (canvas) canvas.style.display = 'none';
      if (fallback) fallback.classList.add('is-active');
    }

    if (!canvas || typeof window.THREE === 'undefined') {
      activateFallback();
      return null;
    }

    var THREE = window.THREE;
    var renderer = null;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: !utils.isMobileViewport(),
        powerPreference: 'high-performance'
      });
    } catch (err) {
      activateFallback();
      return null;
    }

    if (!renderer || !renderer.getContext()) {
      activateFallback();
      return null;
    }

    var reducedMotion = utils.prefersReducedMotion();
    var isMobile = utils.isMobileViewport();

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );

    var baseCameraZ = isMobile ? 16 : 13.5;
    camera.position.set(0, 0, reducedMotion ? baseCameraZ : baseCameraZ + 3.5);

    function updateRendererSize() {
      isMobile = utils.isMobileViewport();
      var maxDpr = isMobile ? 1.25 : 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
    }
    updateRendererSize();

    // Cinematic Crimson + Rim Lighting
    var ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    var crimsonLight = new THREE.PointLight(0xd91b33, 3.6, 30);
    crimsonLight.position.set(5, 3, 7);
    scene.add(crimsonLight);

    var backLight = new THREE.PointLight(0xb51226, 2.4, 26);
    backLight.position.set(-6, -4, 4);
    scene.add(backLight);

    // Shared sculptural materials
    var obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x121216,
      emissive: 0x3b040c,
      emissiveIntensity: 0.45,
      metalness: 0.86,
      roughness: 0.2
    });

    var crimsonWireMat = new THREE.MeshBasicMaterial({
      color: 0xb51226,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });

    var crimsonRingMat = new THREE.MeshBasicMaterial({
      color: 0xd91b33,
      transparent: true,
      opacity: 0.26
    });

    // Curated 3D Geometric Shapes distributed across scroll sections
    // As scrollProgress goes 0 -> 1, shapes move UPWARD section-by-section (+Y)
    var scrollShapes = [];

    function addScrollShape(mesh, config) {
      mesh.position.set(config.x, config.baseY, config.z);
      mesh.userData = {
        baseY: config.baseY,
        travelY: config.travelY,
        rotSpeedX: config.rotSpeedX || 0.18,
        rotSpeedY: config.rotSpeedY || 0.26,
        floatAmp: config.floatAmp || 0.16,
        phase: config.phase || 0
      };
      scene.add(mesh);
      scrollShapes.push(mesh);
    }

    // 1. Hero Top-Left Faceted Crimson Crystal Shard (visible at Home)
    addScrollShape(
      new THREE.Mesh(new THREE.OctahedronGeometry(isMobile ? 0.95 : 1.35, 0), obsidianMat),
      { x: isMobile ? -3.1 : -6.6, baseY: isMobile ? 3.8 : 3.6, z: -2.2, travelY: 9.5, rotSpeedX: 0.2, rotSpeedY: 0.3, phase: 0 }
    );

    // 2. Hero Bottom-Left Faceted Crystal (visible at Home, moves up into About)
    addScrollShape(
      new THREE.Mesh(new THREE.TetrahedronGeometry(isMobile ? 0.85 : 1.15, 0), obsidianMat),
      { x: isMobile ? -2.9 : -6.3, baseY: -3.6, z: -1.8, travelY: 11.0, rotSpeedX: -0.15, rotSpeedY: 0.24, phase: 1.2 }
    );

    // 3. About Section Architectural Wireframe Icosahedron (enters upward as you reach About)
    addScrollShape(
      new THREE.Mesh(new THREE.IcosahedronGeometry(isMobile ? 1.55 : 2.15, 1), crimsonWireMat),
      { x: isMobile ? 2.4 : 5.4, baseY: -7.2, z: -3.5, travelY: 16.5, rotSpeedX: 0.12, rotSpeedY: 0.18, phase: 2.1 }
    );

    // 4. Portfolio Section Sleek Crimson Torus Ring (rises upward into Portfolio)
    addScrollShape(
      new THREE.Mesh(new THREE.TorusGeometry(isMobile ? 1.6 : 2.35, 0.025, 12, isMobile ? 48 : 80), crimsonRingMat),
      { x: isMobile ? -2.2 : -5.2, baseY: -12.5, z: -3.2, travelY: 22.0, rotSpeedX: 0.22, rotSpeedY: -0.16, phase: 3.4 }
    );

    // 5. Products / Contact Section Sculpted Prism (rises upward into lower sections)
    if (!isMobile) {
      addScrollShape(
        new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), obsidianMat),
        { x: 5.8, baseY: -16.8, z: -2.6, travelY: 25.5, rotSpeedX: 0.16, rotSpeedY: 0.28, phase: 4.5 }
      );
      addScrollShape(
        new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.02, 10, 64), crimsonRingMat),
        { x: -4.8, baseY: -20.5, z: -3.4, travelY: 27.5, rotSpeedX: -0.18, rotSpeedY: 0.2, phase: 5.2 }
      );
    }

    function applyThemePalette(theme) {
      var isLight = theme === 'light';
      obsidianMat.color.setHex(isLight ? 0xd4d4dc : 0x121216);
      obsidianMat.emissiveIntensity = isLight ? 0.18 : 0.45;
      crimsonWireMat.opacity = isLight ? 0.16 : 0.24;
      crimsonRingMat.opacity = isLight ? 0.18 : 0.26;
    }
    applyThemePalette(document.documentElement.getAttribute('data-theme'));

    // Pointer & scroll state
    var pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    var scrollProgress = 0;
    var smoothScroll = 0;
    var rafId = null;
    var isRunning = false;
    var clock = new THREE.Clock();

    function onPointerMove(e) {
      if (isMobile || reducedMotion) return;
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    }

    function onScroll() {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = docHeight > 0 ? (window.scrollY || 0) / docHeight : 0;
    }

    if (!isMobile && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var onResize = utils.debounce(function () {
      updateRendererSize();
      renderSingleFrame();
    }, 160);
    window.addEventListener('resize', onResize);

    window.addEventListener('ysn:themechange', function (e) {
      applyThemePalette(e.detail && e.detail.theme);
      renderSingleFrame();
    });

    function updateSceneTransform(elapsed) {
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      smoothScroll += (scrollProgress - smoothScroll) * 0.08;

      // Subtle camera entrance dolly + gentle parallax
      var desiredZ = baseCameraZ - smoothScroll * 1.4;
      camera.position.z += (desiredZ - camera.position.z) * 0.05;
      camera.position.x += (pointer.x * 0.65 - camera.position.x) * 0.05;
      camera.position.y += (pointer.y * 0.45 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -2);

      // Section-by-section upward travel on scroll
      for (var i = 0; i < scrollShapes.length; i++) {
        var mesh = scrollShapes[i];
        var d = mesh.userData;
        mesh.position.y =
          d.baseY + smoothScroll * d.travelY + Math.sin(elapsed * 0.75 + d.phase) * d.floatAmp;
        mesh.rotation.x = elapsed * d.rotSpeedX + smoothScroll * 1.6;
        mesh.rotation.y = elapsed * d.rotSpeedY + smoothScroll * 2.1;
      }

      crimsonLight.position.x = 5 + pointer.x * 2.2;
      crimsonLight.position.y = 3 + pointer.y * 1.8;
    }

    function renderSingleFrame() {
      updateSceneTransform(0);
      renderer.render(scene, camera);
    }

    function animate() {
      if (!isRunning) return;
      rafId = requestAnimationFrame(animate);
      updateSceneTransform(clock.getElapsedTime());
      renderer.render(scene, camera);
    }

    function startLoop() {
      if (reducedMotion) {
        renderSingleFrame();
        return;
      }
      if (!isRunning) {
        isRunning = true;
        clock.start();
        animate();
      }
    }

    function stopLoop() {
      isRunning = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    startLoop();

    return {
      stop: stopLoop,
      start: startLoop
    };
  }

  window.YSN = window.YSN || {};
  window.YSN.threeScene = {
    init: initThreeScene
  };
})();
