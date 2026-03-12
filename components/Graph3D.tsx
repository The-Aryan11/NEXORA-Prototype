"use client";

import React, { useRef, useEffect, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import * as THREE from "three";
import {
  DOMAIN_COLORS,
  type GraphNode,
  type GraphLink,
  type GraphNodeWithCoords,
  type Domain,
} from "@/lib/mockData";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ForceGraph3D = dynamic(() => import("react-force-graph-3d").then((mod) => mod.default || mod), {
  ssr: false,
}) as any;

interface Graph3DProps {
  graphData: {
    nodes: GraphNode[];
    links: GraphLink[];
  };
  onNodeClick: (node: GraphNodeWithCoords) => void;
}

export default function Graph3D({ graphData, onNodeClick }: Graph3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const graphRef = useRef<any>(null);
  const frameIdRef = useRef<number>(0);
  const angleRef = useRef<number>(0);

  const data = useMemo(
    () => ({
      nodes: graphData.nodes.map((n) => ({ ...n })),
      links: graphData.links.map((l) => ({ ...l })),
    }),
    [graphData]
  );

  useEffect(() => {
    const distance = 380;
    function rotate() {
      if (graphRef.current) {
        angleRef.current += 0.0015;
        const x = distance * Math.cos(angleRef.current);
        const z = distance * Math.sin(angleRef.current);
        const y = 80 * Math.sin(angleRef.current * 0.3);
        graphRef.current.cameraPosition({ x, y, z }, { x: 0, y: 0, z: 0 }, 0);
      }
      frameIdRef.current = requestAnimationFrame(rotate);
    }
    const timeout = setTimeout(() => {
      frameIdRef.current = requestAnimationFrame(rotate);
    }, 2000);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frameIdRef.current);
    };
  }, []);

  useEffect(() => {
    function handleResize() {
      if (graphRef.current && containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        graphRef.current.width(clientWidth);
        graphRef.current.height(clientHeight);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getNodeColor = useCallback((node: object): string => {
    const n = node as GraphNodeWithCoords;
    return DOMAIN_COLORS[n.domain as Domain] || "#ffffff";
  }, []);

  const nodeThreeObject = useCallback((node: object): THREE.Object3D => {
    const n = node as GraphNodeWithCoords;
    const color = DOMAIN_COLORS[n.domain as Domain] || "#ffffff";
    const size = (n.val || 3) * 1.2;
    const group = new THREE.Group();

    const innerGeometry = new THREE.SphereGeometry(size, 24, 24);
    const innerMaterial = new THREE.MeshPhongMaterial({
      color: new THREE.Color(color),
      emissive: new THREE.Color(color),
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.9,
      shininess: 100,
    });
    const innerSphere = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(innerSphere);

    const outerGeometry = new THREE.SphereGeometry(size * 1.6, 16, 16);
    const outerMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.08,
    });
    const outerSphere = new THREE.Mesh(outerGeometry, outerMaterial);
    group.add(outerSphere);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) {
      canvas.width = 256;
      canvas.height = 64;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "bold 18px Inter, system-ui, sans-serif";
      const measured = ctx.measureText(n.name);
      const pillWidth = Math.min(measured.width + 24, 240);
      const pillHeight = 28;
      const pillX = (canvas.width - pillWidth) / 2;
      const pillY = 18;

      ctx.fillStyle = "rgba(10, 22, 40, 0.75)";
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(pillX, pillY, pillWidth, pillHeight, 6);
      } else {
        ctx.rect(pillX, pillY, pillWidth, pillHeight);
      }
      ctx.fill();

      ctx.strokeStyle = color + "40";
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(pillX, pillY, pillWidth, pillHeight, 6);
      } else {
        ctx.rect(pillX, pillY, pillWidth, pillHeight);
      }
      ctx.stroke();

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 14px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.name, canvas.width / 2, pillY + pillHeight / 2, 220);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      const spriteMaterial = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(spriteMaterial);
      sprite.position.set(0, size + 8, 0);
      sprite.scale.set(40, 10, 1);
      group.add(sprite);
    }

    return group;
  }, []);

  const handleNodeClick = useCallback(
    (node: object) => {
      const n = node as GraphNodeWithCoords;
      onNodeClick(n);
      if (graphRef.current && n.x !== undefined && n.y !== undefined && n.z !== undefined) {
        cancelAnimationFrame(frameIdRef.current);
        const distance = 120;
        const distRatio = 1 + distance / Math.hypot(n.x, n.y, n.z || 1);
        graphRef.current.cameraPosition(
          { x: n.x * distRatio, y: n.y * distRatio, z: (n.z || 0) * distRatio },
          { x: n.x, y: n.y, z: n.z || 0 },
          1200
        );
        setTimeout(() => {
          try {
            const cam = graphRef.current?.camera?.();
            if (cam) {
              angleRef.current = Math.atan2(cam.position.z, cam.position.x);
            }
          } catch (_e) { /* ignore */ }
          function rotate() {
            if (graphRef.current) {
              angleRef.current += 0.0015;
              const dist = 380;
              const x = dist * Math.cos(angleRef.current);
              const z = dist * Math.sin(angleRef.current);
              const y = 80 * Math.sin(angleRef.current * 0.3);
              graphRef.current.cameraPosition({ x, y, z }, { x: 0, y: 0, z: 0 }, 0);
            }
            frameIdRef.current = requestAnimationFrame(rotate);
          }
          frameIdRef.current = requestAnimationFrame(rotate);
        }, 5000);
      }
    },
    [onNodeClick]
  );

  const getLinkColor = useCallback((): string => {
    return "rgba(255, 255, 255, 0.06)";
  }, []);

  const getLinkLabel = useCallback((link: object): string => {
    const l = link as GraphLink;
    return `<div style="
      background: rgba(10,22,40,0.9);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 10px;
      color: #94a3b8;
      font-family: Inter, system-ui, sans-serif;
      pointer-events: none;
    ">${l.label}</div>`;
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <ForceGraph3D
        ref={graphRef}
        graphData={data}
        nodeRelSize={1}
        nodeThreeObject={nodeThreeObject}
        nodeThreeObjectExtend={false}
        onNodeClick={handleNodeClick}
        nodeLabel={() => ""}
        linkColor={getLinkColor}
        linkOpacity={0.15}
        linkWidth={0.4}
        linkDirectionalParticles={3}
        linkDirectionalParticleWidth={1.2}
        linkDirectionalParticleSpeed={0.006}
        linkDirectionalParticleColor={getNodeColor}
        linkLabel={getLinkLabel}
        linkCurvature={0.15}
        backgroundColor="rgba(0,0,0,0)"
        showNavInfo={false}
        warmupTicks={80}
        cooldownTicks={60}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
        width={containerRef.current?.clientWidth || 800}
        height={containerRef.current?.clientHeight || 600}
      />
    </div>
  );
}