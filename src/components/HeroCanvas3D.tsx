"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvas3DProps {
  activeTrackId: string;
  prefersReducedMotion: boolean;
  pointerOffset: { x: number; y: number };
}

export function HeroCanvas3D({
  activeTrackId,
  prefersReducedMotion,
  pointerOffset,
}: HeroCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef(activeTrackId);
  const pointerRef = useRef(pointerOffset);

  useEffect(() => {
    trackRef.current = activeTrackId;
  }, [activeTrackId]);

  useEffect(() => {
    pointerRef.current = pointerOffset;
  }, [pointerOffset]);

  useEffect(() => {
    if (prefersReducedMotion || window.innerWidth < 640) return;
    const container = containerRef.current;
    if (!container) return;

    const probeCanvas = document.createElement("canvas");
    const hasWebgl = Boolean(
      probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl")
    );
    if (!hasWebgl) {
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: probeCanvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0.2, 0.35, 9.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];

    const rootGroup = new THREE.Group();
    rootGroup.position.x = width >= 900 ? 0.55 : 0;
    scene.add(rootGroup);

    // Subtle 3D blueprint plane grid
    const gridHelper = new THREE.GridHelper(14, 18, 0x2dd4bf, 0x0f5f66);
    gridHelper.position.set(0, -1.9, -1.2);
    gridHelper.rotation.x = 0.28;
    const gridMat = gridHelper.material;
    if (Array.isArray(gridMat)) {
      for (const m of gridMat) {
        m.transparent = true;
        m.opacity = 0.26;
        disposables.push(m);
      }
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.26;
      disposables.push(gridMat);
    }
    disposables.push(gridHelper.geometry);
    rootGroup.add(gridHelper);

    // Dual wider orbiting orbital rings framing the HUD perimeter
    const outerRingGeo = new THREE.TorusGeometry(3.35, 0.02, 8, 84);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      transparent: true,
      opacity: 0.56,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = -0.25;
    rootGroup.add(outerRing);
    disposables.push(outerRingGeo, outerRingMat);

    const goldRingGeo = new THREE.TorusGeometry(2.45, 0.022, 8, 72);
    const goldRingMat = new THREE.MeshBasicMaterial({
      color: 0xffddb3,
      transparent: true,
      opacity: 0.65,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldRing.rotation.x = -Math.PI * 0.31;
    goldRing.rotation.z = 0.4;
    rootGroup.add(goldRing);
    disposables.push(goldRingGeo, goldRingMat);

    // 4 architectural node formations spread cleanly around open canvas & perimeter
    const nodePositions = [
      new THREE.Vector3(-2.6, 1.45, 0.25),
      new THREE.Vector3(-0.35, -0.55, 1.05),
      new THREE.Vector3(1.45, 1.55, -0.15),
      new THREE.Vector3(3.15, -0.75, 0.45),
    ];

    const nodeColors = [0x5eead4, 0xffddb3, 0x2dd4bf, 0xffffff];
    const nodeClusters: Array<{
      group: THREE.Group;
      coreMat: THREE.MeshBasicMaterial;
      wireMat: THREE.LineBasicMaterial;
      basePos: THREE.Vector3;
      phase: number;
    }> = [];

    nodePositions.forEach((pos, idx) => {
      const group = new THREE.Group();
      group.position.copy(pos);

      const coreGeo =
        idx === 1
          ? new THREE.OctahedronGeometry(0.48, 0)
          : new THREE.IcosahedronGeometry(0.35, 0);
      const coreMat = new THREE.MeshBasicMaterial({
        color: nodeColors[idx],
        transparent: true,
        opacity: idx === 1 ? 0.9 : 0.78,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);
      disposables.push(coreGeo, coreMat);

      const shellGeo = new THREE.BoxGeometry(
        idx === 1 ? 1.05 : 0.78,
        idx === 1 ? 1.05 : 0.78,
        idx === 1 ? 1.05 : 0.78
      );
      const edgesGeo = new THREE.EdgesGeometry(shellGeo);
      const wireMat = new THREE.LineBasicMaterial({
        color: idx === 1 ? 0xffddb3 : 0x5eead4,
        transparent: true,
        opacity: 0.75,
      });
      const shellEdges = new THREE.LineSegments(edgesGeo, wireMat);
      group.add(shellEdges);
      disposables.push(shellGeo, edgesGeo, wireMat);

      rootGroup.add(group);
      nodeClusters.push({
        group,
        coreMat,
        wireMat,
        basePos: pos.clone(),
        phase: idx * 1.35,
      });
    });

    // Curved data-flow pipelines + moving pulse packets
    const curves = [
      new THREE.CatmullRomCurve3([
        nodePositions[0]!,
        new THREE.Vector3(-1.35, 1.1, 0.45),
        nodePositions[1]!,
      ]),
      new THREE.CatmullRomCurve3([
        nodePositions[1]!,
        new THREE.Vector3(0.45, -0.55, 0.85),
        nodePositions[2]!,
      ]),
      new THREE.CatmullRomCurve3([
        nodePositions[2]!,
        new THREE.Vector3(1.85, 0.15, 0.45),
        nodePositions[3]!,
      ]),
      new THREE.CatmullRomCurve3([
        nodePositions[0]!,
        new THREE.Vector3(-0.2, 1.45, -0.7),
        nodePositions[3]!,
      ]),
    ];

    const pulseGeo = new THREE.SphereGeometry(0.065, 10, 10);
    disposables.push(pulseGeo);

    const pulsePackets: Array<{
      mesh: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      speed: number;
      offset: number;
    }> = [];

    curves.forEach((curve, idx) => {
      const pts = curve.getPoints(32);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: idx === 3 ? 0xffddb3 : 0x5eead4,
        transparent: true,
        opacity: idx === 3 ? 0.65 : 0.78,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      rootGroup.add(line);
      disposables.push(lineGeo, lineMat);

      for (let p = 0; p < 2; p++) {
        const packetMat = new THREE.MeshBasicMaterial({
          color: p === 0 ? 0xffddb3 : 0x5eead4,
        });
        const mesh = new THREE.Mesh(pulseGeo, packetMat);
        rootGroup.add(mesh);
        disposables.push(packetMat);
        pulsePackets.push({
          mesh,
          curve,
          speed: 0.28 + idx * 0.04,
          offset: p * 0.5 + idx * 0.17,
        });
      }
    });

    // Ambient volumetric particle constellation
    const particleCount = 96;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.sin(i * 17.3) * 0.5 + (i % 7) / 7 - 0.5) * 9.5;
      particlePositions[i * 3 + 1] = Math.cos(i * 11.7) * 2.9;
      particlePositions[i * 3 + 2] = (Math.sin(i * 5.9) - 0.2) * 3.6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0x99f6e4,
      size: 0.072,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);
    disposables.push(particleGeo, particleMat);

    // Track state tint presets
    const trackPreset: Record<
      string,
      { rotY: number; rotX: number; accentHex: number }
    > = {
      docs: { rotY: -0.18, rotX: 0.08, accentHex: 0x5eead4 },
      property: { rotY: 0.24, rotX: 0.16, accentHex: 0xffddb3 },
      reviews: { rotY: -0.35, rotX: -0.06, accentHex: 0x6ee7b7 },
    };

    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();
    let contextLost = false;

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      rootGroup.position.x = w >= 900 ? 0.55 : 0;
    };
    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId && !contextLost && !document.hidden) {
          startTime = performance.now() - elapsedMs;
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let elapsedMs = 0;
    const onVisibilityChange = () => {
      if (!document.hidden && isVisible && !rafId && !contextLost) {
        startTime = performance.now() - elapsedMs;
        rafId = window.requestAnimationFrame(animate);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const targetColor = new THREE.Color(0x5eead4);

    const animate = (now: number) => {
      if (!isVisible || document.hidden || contextLost || !renderer) {
        rafId = 0;
        return;
      }

      elapsedMs = Math.max(0, now - startTime);
      const t = elapsedMs * 0.001;

      const preset = trackPreset[trackRef.current] ?? trackPreset.docs!;
      targetColor.setHex(preset.accentHex);

      // Gentle track + cursor-responsive parallax
      const targetRotY = preset.rotY + pointerRef.current.x * 0.34;
      const targetRotX = preset.rotX + pointerRef.current.y * 0.22;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.055;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.055;

      outerRing.rotation.z = t * 0.16;
      goldRing.rotation.y = -t * 0.22;
      particles.rotation.y = t * 0.04;

      nodeClusters.forEach((node, idx) => {
        node.group.position.y =
          node.basePos.y + Math.sin(t * 1.45 + node.phase) * 0.14;
        node.group.rotation.y = t * (0.35 + idx * 0.07);
        node.group.rotation.x = Math.sin(t * 0.6 + node.phase) * 0.25;
        if (idx === 1) {
          node.wireMat.color.lerp(targetColor, 0.08);
        }
      });

      pulsePackets.forEach((packet) => {
        const wrapped = ((t * packet.speed + packet.offset) % 1 + 1) % 1;
        const u = Math.min(0.9999, Math.max(0, wrapped));
        packet.curve.getPointAt(u, packet.mesh.position);
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (renderer) {
        renderer.domElement.removeEventListener(
          "webglcontextlost",
          handleContextLost
        );
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
      for (const d of disposables) {
        d.dispose();
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
