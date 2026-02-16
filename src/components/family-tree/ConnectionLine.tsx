import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Connection } from "@/data/familyData";

interface ConnectionLineProps {
  connection: Connection;
  fromPos: [number, number, number];
  toPos: [number, number, number];
  isHighlighted: boolean;
  isFaded: boolean;
}

export default function ConnectionLine({
  connection,
  fromPos,
  toPos,
  isHighlighted,
  isFaded,
}: ConnectionLineProps) {
  const lineRef = useRef<THREE.Line>(null);

  const points = useMemo(() => {
    const start = new THREE.Vector3(...fromPos);
    const end = new THREE.Vector3(...toPos);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    mid.y += connection.type === "spouse" ? 0.3 : 0.8;

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(24);
  }, [fromPos, toPos, connection.type]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    return geo;
  }, [points]);

  const color = useMemo(() => {
    if (isHighlighted)
      return connection.type === "spouse" ? "#ff66aa" : "#00ffff";
    return connection.type === "spouse" ? "#663355" : "#668af7";
  }, [isHighlighted, connection.type]);

  useFrame(({ clock }) => {
    if (lineRef.current) {
      const mat = lineRef.current.material as any;
      if (mat.dashOffset !== undefined) {
        mat.dashOffset = -(clock.getElapsedTime() * 0.5);
      }
    }
  });

  return (
    <primitive
      ref={lineRef}
      object={(() => {
        const line = new THREE.Line(
          geometry,
          new THREE.LineDashedMaterial({
            color,
            transparent: true,
            opacity: isFaded ? 0.05 : isHighlighted ? 0.9 : 6.5,
            dashSize: 0.3,
            gapSize: 0.15,
          }),
        );
        line.computeLineDistances();
        return line;
      })()}
    />
  );
}
