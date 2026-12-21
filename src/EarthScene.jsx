
import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EarthScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    let observer;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 5.2;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default"
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const earthGeometry = new THREE.SphereGeometry(1.45, 64, 64);

    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x1768a8,
      shininess: 22,
      specular: new THREE.Color(0x397cae)
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earthGroup.add(earth);

    const landMaterial = new THREE.MeshPhongMaterial({
      color: 0x32d6c4,
      shininess: 8
    });

    const landShapes = [
      [-0.35, 0.58, 0.48, 0.28],
      [-0.62, 0.05, 0.22, 0.42],
      [-0.48, -0.48, 0.23, 0.55],
      [0.35, 0.55, 0.35, 0.23],
      [0.52, 0.15, 0.42, 0.32],
      [0.35, -0.30, 0.27, 0.45],
      [0.75, -0.58, 0.16, 0.12]
    ];

    landShapes.forEach(([x, y, width, height]) => {
      const land = new THREE.Mesh(
        new THREE.SphereGeometry(1.463, 24, 16),
        landMaterial
      );
      land.scale.set(width, height, 0.12);
      land.position.set(x, y, 0.15);
      earthGroup.add(land);
    });

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.56, 48, 48),
      new THREE.MeshBasicMaterial({
        color: 0x25baff,
        transparent: true,
        opacity: 0.13,
        side: THREE.BackSide
      })
    );
    earthGroup.add(atmosphere);

    const ambient = new THREE.AmbientLight(0x8299c9, 1.6);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 3);
    sun.position.set(3, 2, 4);
    scene.add(sun);

    const orbit = new THREE.Group();
    scene.add(orbit);

    const satellite = new THREE.Group();

    const satelliteBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.12, 0.16),
      new THREE.MeshStandardMaterial({
        color: 0xe8f5ff,
        metalness: 0.8,
        roughness: 0.25
      })
    );
    satellite.add(satelliteBody);

    const panelMaterial = new THREE.MeshStandardMaterial({
      color: 0x278cff,
      metalness: 0.55,
      roughness: 0.3
    });

    [-1, 1].forEach(side => {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.1, 0.025),
        panelMaterial
      );
      panel.position.x = side * 0.25;
      satellite.add(panel);
    });

    satellite.position.set(2.15, 0, 0);
    orbit.add(satellite);

    const starsGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 450; i++) {
      starPositions.push(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        -2 - Math.random() * 5
      );
    }

    starsGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const stars = new THREE.Points(
      starsGeometry,
      new THREE.PointsMaterial({
        color: 0xb9dfff,
        size: 0.018,
        transparent: true,
        opacity: 0.8
      })
    );
    scene.add(stars);

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let velocityX = 0;

    function pointerDown(event) {
      dragging = true;
      previousX = event.clientX;
      previousY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    }

    function pointerMove(event) {
      if (!dragging) return;

      const dx = event.clientX - previousX;
      const dy = event.clientY - previousY;

      earthGroup.rotation.y += dx * 0.006;
      earthGroup.rotation.x += dy * 0.004;
      earthGroup.rotation.x = THREE.MathUtils.clamp(
        earthGroup.rotation.x,
        -0.65,
        0.65
      );

      velocityX = dx * 0.0005;
      previousX = event.clientX;
      previousY = event.clientY;
    }

    function pointerUp() {
      dragging = false;
    }

    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.style.cursor = "grab";

    renderer.domElement.addEventListener("pointerdown", pointerDown);
    renderer.domElement.addEventListener("pointermove", pointerMove);
    renderer.domElement.addEventListener("pointerup", pointerUp);
    renderer.domElement.addEventListener("pointercancel", pointerUp);

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let lastTime = 0;

    function animate(time) {
      frameId = requestAnimationFrame(animate);

      if (time - lastTime < 32) return;
      lastTime = time;

      if (!dragging) {
        earthGroup.rotation.y += 0.0018 + velocityX;
        velocityX *= 0.96;
      }

      orbit.rotation.y += 0.009;
      orbit.rotation.x = 0.35;
      stars.rotation.z += 0.00008;

      renderer.render(scene, camera);
    }

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();

      renderer.domElement.removeEventListener("pointerdown", pointerDown);
      renderer.domElement.removeEventListener("pointermove", pointerMove);
      renderer.domElement.removeEventListener("pointerup", pointerUp);
      renderer.domElement.removeEventListener("pointercancel", pointerUp);

      scene.traverse(object => {
        object.geometry?.dispose();

        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(material => material.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="jvd-earth-scene"
      role="img"
      aria-label="Interactive rotating three-dimensional Earth with orbiting satellite"
    />
  );
}

