import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createCardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1400;
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 1024, 1400);
  gradient.addColorStop(0, '#0cff7a');
  gradient.addColorStop(0.42, '#057441');
  gradient.addColorStop(1, '#02120b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let i = 0; i < 22; i += 1) {
    ctx.fillRect(0, i * 72, canvas.width, 2);
  }

  ctx.save();
  ctx.translate(512, 610);
  ctx.rotate(-0.18);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.arc(0, 0, 360, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 150px "Microsoft YaHei", Arial, sans-serif';
  ctx.fillText('QI BIN', 92, 228);

  ctx.font = '700 76px "Microsoft YaHei", Arial, sans-serif';
  ctx.fillText('AI \u8bbe\u8ba1', 92, 380);
  ctx.fillText('VIBE CODING', 92, 478);

  ctx.font = '500 43px "Microsoft YaHei", Arial, sans-serif';
  ctx.fillText('\u89c6\u89c9\u7cfb\u7edf', 92, 668);
  ctx.fillText('\u54c1\u724c\u539f\u578b', 92, 730);
  ctx.fillText('AI \u5de5\u4f5c\u6d41', 92, 792);

  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 5;
  ctx.strokeRect(92, 1012, 840, 180);

  ctx.font = '700 38px "Microsoft YaHei", Arial, sans-serif';
  ctx.fillText('\u5e94\u5c4a\u6bd5\u4e1a\u751f', 126, 1088);
  ctx.font = '500 34px "Microsoft YaHei", Arial, sans-serif';
  ctx.fillText('\u4e0a\u6d77 / \u6c42\u804c\u65b9\u5411\uff1aAI \u8bbe\u8ba1', 126, 1154);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export default function EnergyScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03120b, 0.052);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.15, 7.4);

    const group = new THREE.Group();
    scene.add(group);

    const cardGeometry = new THREE.BoxGeometry(2.05, 2.8, 0.12, 8, 8, 1);
    const cardTexture = createCardTexture();
    const cardMaterials = [
      new THREE.MeshStandardMaterial({ color: 0x042818, metalness: 0.45, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x042818, metalness: 0.45, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x042818, metalness: 0.45, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x042818, metalness: 0.45, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({
        map: cardTexture,
        color: 0xffffff,
        emissive: 0x063a20,
        emissiveIntensity: 0.34,
        metalness: 0.12,
        roughness: 0.32,
      }),
      new THREE.MeshStandardMaterial({ color: 0x021209, metalness: 0.55, roughness: 0.45 }),
    ];
    const card = new THREE.Mesh(cardGeometry, cardMaterials);
    card.rotation.set(-0.08, -0.24, -0.12);
    group.add(card);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.74, 0.012, 12, 96), ringMaterial);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.008, 12, 120), ringMaterial.clone());
    ringA.rotation.set(1.18, 0.14, 0.14);
    ringB.rotation.set(1.42, -0.24, 0.46);
    ringB.material.opacity = 0.34;
    group.add(ringA, ringB);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.34, 2),
      new THREE.MeshStandardMaterial({
        color: 0xdfffe8,
        emissive: 0x7dff9c,
        emissiveIntensity: 1.6,
        roughness: 0.22,
        metalness: 0.15,
      }),
    );
    core.position.set(1.08, -0.45, 0.48);
    group.add(core);

    const pointLight = new THREE.PointLight(0x8bff9d, 5.2, 11);
    pointLight.position.set(0, 1.4, 2.8);
    scene.add(pointLight);
    scene.add(new THREE.AmbientLight(0x5fe88d, 0.38));

    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshBasicMaterial({
        color: 0x0b3f24,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
      }),
    );
    plane.position.set(0, -2.4, -2.2);
    plane.rotation.x = -Math.PI / 2.18;
    scene.add(plane);

    const particleCount = 1000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2 + Math.random() * 7.5;
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.4;
      positions[i * 3 + 2] = Math.sin(angle) * radius - 2.2;

      const green = 0.48 + Math.random() * 0.52;
      colors[i * 3] = Math.random() > 0.82 ? 0.95 : 0.12;
      colors[i * 3 + 1] = green;
      colors[i * 3 + 2] = 0.42 + Math.random() * 0.3;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        size: 0.018,
        transparent: true,
        opacity: 0.78,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(particles);

    const mouse = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scroll = window.scrollY / maxScroll;

      target.x += (mouse.x - target.x) * 0.045;
      target.y += (mouse.y - target.y) * 0.045;

      group.rotation.y = -0.28 + target.x * 0.12 + scroll * 0.86;
      group.rotation.x = -0.08 - target.y * 0.08 + Math.sin(elapsed * 0.52) * 0.035;
      group.rotation.z = -0.1 + Math.sin(elapsed * 0.31) * 0.035;
      group.position.y = Math.sin(elapsed * 0.62) * 0.12 - scroll * 0.38;

      card.rotation.z = -0.12 + Math.sin(elapsed * 0.46) * 0.035;
      ringA.rotation.z = elapsed * 0.18;
      ringB.rotation.z = -elapsed * 0.11;
      core.rotation.x = elapsed * 0.72;
      core.rotation.y = elapsed * 0.92;
      core.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.08);

      particles.rotation.y = elapsed * 0.018 + scroll * 0.55;
      particles.rotation.x = -0.08 + target.y * 0.02;

      pointLight.intensity = 4.4 + Math.sin(elapsed * 1.6) * 0.55;
      camera.position.x += (target.x * 0.22 - camera.position.x) * 0.04;
      camera.position.y += (0.12 - target.y * 0.08 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.1, 0);

      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      cardTexture.dispose();
      cardGeometry.dispose();
      ringA.geometry.dispose();
      ringB.geometry.dispose();
      core.geometry.dispose();
      plane.geometry.dispose();
      particlesGeometry.dispose();
      [...cardMaterials, ringMaterial, ringB.material, core.material, plane.material, particles.material].forEach(
        (material) => material.dispose(),
      );
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="energy-scene" ref={mountRef} aria-hidden="true" />;
}
