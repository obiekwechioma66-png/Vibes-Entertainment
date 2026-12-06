"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const BASE_TILT_X = THREE.MathUtils.degToRad(9);
const MAX_MOUSE_TILT = THREE.MathUtils.degToRad(5);
const SPIN_RADIANS_PER_SECOND = (Math.PI * 2) / 9;

function makeGoldRecord(scene) {
  const tilt = new THREE.Group();
  const spin = new THREE.Group();
  scene.add(tilt);
  tilt.add(spin);
  tilt.rotation.x = BASE_TILT_X;

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xd7b443,
    metalness: 0.92,
    roughness: 0.24,
    clearcoat: 0.38,
    clearcoatRoughness: 0.2,
  });
  const labelMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xe5c45b,
    metalness: 0.66,
    roughness: 0.28,
    clearcoat: 0.5,
    clearcoatRoughness: 0.18,
  });
  const grooveMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x80621a,
    metalness: 0.86,
    roughness: 0.34,
    clearcoat: 0.25,
    clearcoatRoughness: 0.26,
  });
  const rimMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffe07b,
    metalness: 0.96,
    roughness: 0.14,
    clearcoat: 0.7,
    clearcoatRoughness: 0.12,
  });
  const geometries = [];
  const materials = [gold, labelMaterial, grooveMaterial, rimMaterial];

  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.075, 192, 1, false), gold);
  geometries.push(disc.geometry);
  disc.rotation.x = Math.PI / 2;
  spin.add(disc);

  const groovePieces = [];
  for (let index = 0; index < 43; index += 1) {
    groovePieces.push(new THREE.TorusGeometry(0.51 + index * 0.020, 0.0026, 4, 128));
  }
  const grooveGeometry = mergeGeometries(groovePieces, false);
  groovePieces.forEach((geometry) => geometry.dispose());
  if (!grooveGeometry) throw new Error("Unable to create vinyl grooves.");
  geometries.push(grooveGeometry);
  const grooves = new THREE.Mesh(grooveGeometry, grooveMaterial);
  grooves.position.z = 0.0415;
  spin.add(grooves);

  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.014, 96), labelMaterial);
  geometries.push(label.geometry);
  label.rotation.x = Math.PI / 2;
  label.position.z = 0.047;
  spin.add(label);

  const spindleMaterial = new THREE.MeshBasicMaterial({ color: 0x171108 });
  materials.push(spindleMaterial);
  const spindle = new THREE.Mesh(
    new THREE.CircleGeometry(0.036, 40),
    spindleMaterial,
  );
  geometries.push(spindle.geometry);
  spindle.position.z = 0.055;
  spin.add(spindle);

  const edge = new THREE.Mesh(
    new THREE.TorusGeometry(1.49, 0.009, 8, 192),
    rimMaterial,
  );
  geometries.push(edge.geometry);
  edge.position.z = 0.04;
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
    let targetTiltX = BASE_TILT_X;
    let targetTiltY = 0;
    let elapsedSeconds = 0;
    let highlightLight;
    let record;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1.9, 1.9, 1.9, -1.9, 0.1, 20);
      camera.position.z = 5.1;
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      scene.add(new THREE.HemisphereLight(0xfff0bb, 0x30230b, 1.7));

      const keyLight = new THREE.DirectionalLight(0xffedaa, 3.5);
      keyLight.position.set(-2.8, 3.5, 4.8);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xc89522, 2.4);
      rimLight.position.set(3.5, -1.5, 2.5);
      scene.add(rimLight);
      highlightLight = new THREE.PointLight(0xffe7a5, 8, 7, 2);
      highlightLight.position.set(2.5, -1.5, 2.4);
      scene.add(highlightLight);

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
        const halfHeight = 1.9;
        const halfWidth = halfHeight * (width / height);
        camera.left = -halfWidth;
        camera.right = halfWidth;
        camera.top = halfHeight;
        camera.bottom = -halfHeight;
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
        if (event.pointerType !== "mouse" || window.innerWidth <= 700) return;
        const bounds = wrapper.getBoundingClientRect();
        const x = THREE.MathUtils.clamp(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -1, 1);
        const y = THREE.MathUtils.clamp(((event.clientY - bounds.top) / bounds.height) * 2 - 1, -1, 1);
        const distance = Math.max(1, Math.hypot(x, y));
        targetTiltX = BASE_TILT_X - (y / distance) * MAX_MOUSE_TILT;
        targetTiltY = (x / distance) * MAX_MOUSE_TILT;
      };
      const onPointerLeave = () => {
        targetTiltX = BASE_TILT_X;
        targetTiltY = 0;
      };
      wrapper.addEventListener("pointermove", onPointerMove);
      wrapper.addEventListener("pointerleave", onPointerLeave);

      function animate(time) {
        frameId = 0;
        if (!inView || !pageVisible) return;
        const delta = lastFrameTime ? Math.min((time - lastFrameTime) / 1000, 0.05) : 0;
        lastFrameTime = time;
        elapsedSeconds += delta;
        record.spin.rotation.z = (record.spin.rotation.z + delta * SPIN_RADIANS_PER_SECOND) % (Math.PI * 2);
        const sweepAngle = elapsedSeconds * 0.18;
        highlightLight.position.set(Math.cos(sweepAngle) * 2.8, Math.sin(sweepAngle) * 2.8, 2.5);
        const tiltEase = 1 - Math.exp(-8 * delta);
        record.tilt.rotation.x += (targetTiltX - record.tilt.rotation.x) * tiltEase;
        record.tilt.rotation.y += (targetTiltY - record.tilt.rotation.y) * tiltEase;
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
      <span className="vinyl-orbit-ring orbit-ring-one" aria-hidden="true" />
      <span className="vinyl-orbit-ring orbit-ring-two" aria-hidden="true" />
      <span className="vinyl-orbit-ring orbit-ring-three" aria-hidden="true" />
      <span className="vinyl-spark spark-one" aria-hidden="true">✳</span>
      <span className="vinyl-spark spark-two" aria-hidden="true">✳</span>
      <span className="vinyl-caption" aria-hidden="true">SOUNDTRACK YOUR MOMENT</span>
    </div>
  );
}
