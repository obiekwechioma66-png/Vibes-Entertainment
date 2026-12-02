"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function makeGoldRecord(scene) {
  const tilt = new THREE.Group();
  const spin = new THREE.Group();
  scene.add(tilt);
  tilt.add(spin);
  tilt.rotation.x = 0.16;
  tilt.rotation.y = -0.18;

  const gold = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.76,
    roughness: 0.28,
  });
  const labelMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8c858,
    metalness: 0.58,
    roughness: 0.32,
  });
  const grooveMaterial = new THREE.MeshBasicMaterial({ color: 0x55420f });
  const geometries = [];
  const materials = [gold, labelMaterial, grooveMaterial];

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.11, 96), gold);
  geometries.push(disc.geometry);
  disc.rotation.x = Math.PI / 2;
  spin.add(disc);

  for (let index = 0; index < 13; index += 1) {
    const groove = new THREE.Mesh(
      new THREE.TorusGeometry(0.52 + index * 0.071, 0.006, 4, 96),
      grooveMaterial,
    );
    geometries.push(groove.geometry);
    groove.position.z = 0.06;
    spin.add(groove);
  }

  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.025, 48), labelMaterial);
  geometries.push(label.geometry);
  label.rotation.x = Math.PI / 2;
  label.position.z = 0.075;
  spin.add(label);

  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.006, 24),
    new THREE.MeshBasicMaterial({ color: 0x241b08 }),
  );
  geometries.push(spindle.geometry);
  materials.push(spindle.material);
  spindle.rotation.x = Math.PI / 2;
  spindle.position.z = 0.092;
  spin.add(spindle);

  return { tilt, spin, geometries, materials };
}

export default function ThreeRecord({ fallback }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return undefined;

    let renderer;
    let frameId;
    let resizeObserver;
    let targetTiltX = 0.16;
    let targetTiltY = -0.18;
    let record;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
      camera.position.z = 5.1;
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      scene.add(new THREE.HemisphereLight(0xfff0bb, 0x30230b, 2.2));

      const keyLight = new THREE.DirectionalLight(0xffedaa, 4.2);
      keyLight.position.set(-2.8, 3.5, 4.8);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xc89522, 2.7);
      rimLight.position.set(3.5, -1.5, -2.5);
      scene.add(rimLight);

      record = makeGoldRecord(scene);

      const resize = () => {
        const width = Math.max(1, wrapper.clientWidth);
        const height = Math.max(1, wrapper.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(wrapper);
      resize();

      const onPointerMove = (event) => {
        if (event.pointerType === "touch" || window.innerWidth <= 700) return;
        const bounds = wrapper.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        targetTiltX = 0.16 - y * 0.12;
        targetTiltY = -0.18 + x * 0.16;
      };
      const onPointerLeave = () => {
        targetTiltX = 0.16;
        targetTiltY = -0.18;
      };
      wrapper.addEventListener("pointermove", onPointerMove);
      wrapper.addEventListener("pointerleave", onPointerLeave);

      const animate = () => {
        record.spin.rotation.z -= 0.003;
        record.tilt.rotation.x += (targetTiltX - record.tilt.rotation.x) * 0.035;
        record.tilt.rotation.y += (targetTiltY - record.tilt.rotation.y) * 0.035;
        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      };
      animate();

      return () => {
        window.cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
        wrapper.removeEventListener("pointermove", onPointerMove);
        wrapper.removeEventListener("pointerleave", onPointerLeave);
        record.geometries.forEach((geometry) => geometry.dispose());
        record.materials.forEach((material) => material.dispose());
        renderer.dispose();
      };
    } catch {
      setFailed(true);
      return undefined;
    }
  }, []);

  if (failed) return fallback ?? null;

  return (
    <div className="vinyl-wrap three-vinyl-wrap" ref={wrapperRef} role="img" aria-label="Slowly spinning 3D gold vinyl record">
      <div className="vinyl-shadow" />
      <canvas className="three-record-canvas" ref={canvasRef} aria-hidden="true" />
      <span className="vinyl-spark spark-one" aria-hidden="true">✳</span>
      <span className="vinyl-spark spark-two" aria-hidden="true">✳</span>
      <span className="vinyl-caption" aria-hidden="true">SOUNDTRACK YOUR MOMENT</span>
    </div>
  );
}
