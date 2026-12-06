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

  const edge = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.018, 5, 96),
    new THREE.MeshStandardMaterial({ color: 0xffdf72, metalness: 0.88, roughness: 0.18 }),
  );
  geometries.push(edge.geometry);
  materials.push(edge.material);
  edge.position.z = 0.055;
  spin.add(edge);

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
    let intersectionObserver;
    let inView = true;
    let pageVisible = !document.hidden;
    let lastFrameTime = 0;
    let targetTiltX = 0.16;
    let targetTiltY = -0.18;
    let record;
    let touchDragging = false;
    let lastTouchX = 0;
    let lastTouchY = 0;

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

      const onContextLost = (event) => {
        event.preventDefault();
        setFailed(true);
      };
      canvas.addEventListener("webglcontextlost", onContextLost, { once: true });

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

      const scheduleFrame = () => {
        if (inView && pageVisible && !frameId) {
          frameId = window.requestAnimationFrame(animate);
        }
      };

      if ("IntersectionObserver" in window) {
        intersectionObserver = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView) scheduleFrame();
        }, { threshold: 0.05 });
        intersectionObserver.observe(wrapper);
      }

      const onVisibilityChange = () => {
        pageVisible = !document.hidden;
        if (pageVisible) scheduleFrame();
        else if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      const onPointerMove = (event) => {
        if (event.pointerType === "touch") {
          if (!touchDragging) return;
          const deltaX = event.clientX - lastTouchX;
          const deltaY = event.clientY - lastTouchY;
          lastTouchX = event.clientX;
          lastTouchY = event.clientY;
          targetTiltY = THREE.MathUtils.clamp(targetTiltY + deltaX * 0.008, -0.42, 0.06);
          targetTiltX = THREE.MathUtils.clamp(targetTiltX + deltaY * 0.008, 0.02, 0.38);
          return;
        }
        if (window.innerWidth <= 700) return;
        const bounds = wrapper.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        targetTiltX = 0.16 - y * 0.12;
        targetTiltY = -0.18 + x * 0.16;
      };
      const onPointerLeave = () => {
        touchDragging = false;
        targetTiltX = 0.16;
        targetTiltY = -0.18;
      };
      const onPointerDown = (event) => {
        if (event.pointerType !== "touch") return;
        touchDragging = true;
        lastTouchX = event.clientX;
        lastTouchY = event.clientY;
      };
      const onPointerUp = (event) => {
        if (event.pointerType !== "touch") return;
        touchDragging = false;
        targetTiltX = 0.16;
        targetTiltY = -0.18;
      };
      wrapper.addEventListener("pointermove", onPointerMove);
      wrapper.addEventListener("pointerleave", onPointerLeave);
      wrapper.addEventListener("pointerdown", onPointerDown);
      wrapper.addEventListener("pointerup", onPointerUp);
      wrapper.addEventListener("pointercancel", onPointerUp);

      function animate(time) {
        frameId = 0;
        if (!inView || !pageVisible) return;
        const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 0;
        lastFrameTime = time;
        record.spin.rotation.z -= delta * 0.72;
        record.tilt.position.y = Math.sin(time * 0.0011) * 0.07;
        record.tilt.rotation.x += (targetTiltX - record.tilt.rotation.x) * 0.035;
        record.tilt.rotation.y += (targetTiltY - record.tilt.rotation.y) * 0.035;
        renderer.render(scene, camera);
        scheduleFrame();
      }
      scheduleFrame();

      return () => {
        if (frameId) window.cancelAnimationFrame(frameId);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        canvas.removeEventListener("webglcontextlost", onContextLost);
        wrapper.removeEventListener("pointermove", onPointerMove);
        wrapper.removeEventListener("pointerleave", onPointerLeave);
        wrapper.removeEventListener("pointerdown", onPointerDown);
        wrapper.removeEventListener("pointerup", onPointerUp);
        wrapper.removeEventListener("pointercancel", onPointerUp);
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
    <div className="vinyl-wrap three-vinyl-wrap" ref={wrapperRef} role="img" aria-label="Spinning gold vinyl record">
      <div className="vinyl-shadow" />
      <canvas className="three-record-canvas" ref={canvasRef} aria-hidden="true" />
      <span className="vinyl-spark spark-one" aria-hidden="true">✳</span>
      <span className="vinyl-spark spark-two" aria-hidden="true">✳</span>
      <span className="vinyl-caption" aria-hidden="true">SOUNDTRACK YOUR MOMENT</span>
    </div>
  );
}
