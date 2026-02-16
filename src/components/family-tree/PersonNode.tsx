import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import * as THREE from "three";
import type { FamilyMember } from "@/data/familyData";

interface PersonNodeProps {
  member: FamilyMember;
  position: [number, number, number];
  isSelected: boolean;
  isHighlighted: boolean;
  isFaded: boolean;
  onClick: (id: string) => void;
}

export default function PersonNode({
  member,
  position,
  isSelected,
  isHighlighted,
  isFaded,
  onClick,
}: PersonNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const baseColor = useMemo(
    () => (isSelected ? "#00ffff" : isHighlighted ? "#66ddff" : "#4488cc"),
    [isSelected, isHighlighted],
  );

  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  // useFrame(({ clock }) => {
  //   if (meshRef.current) {
  //     const t = clock.getElapsedTime();
  //     meshRef.current.position.y =
  //       position[1] + Math.sin(t * 0.5 + floatOffset) * 0.15;
  //   }
  //   if (glowRef.current) {
  //     const t = clock.getElapsedTime();
  //     const scale = 1 + Math.sin(t * 2 + floatOffset) * 0.08;
  //     glowRef.current.scale.set(scale, scale, scale);
  //   }
  // });

  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(t * 0.5 + floatOffset) * 0.15;
    }

    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 2 + floatOffset) * 0.08;
      glowRef.current.scale.set(scale, scale, scale);
    }
  });

  const opacity = isFaded ? 0.15 : 1;

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick(member.id);
        }}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial
          color={hovered ? "#00ffff" : baseColor}
          emissive={hovered || isSelected ? "#00ffff" : baseColor}
          emissiveIntensity={hovered || isSelected ? 0.8 : 0.3}
          transparent
          opacity={opacity}
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>

      {/* Glow ring */}
      <mesh ref={glowRef} position={[0, position[1] - position[1], 0]}>
        <ringGeometry args={[0.6, 0.75, 32]} />
        <meshBasicMaterial
          color={isSelected ? "#00ffff" : "#2266aa"}
          transparent
          opacity={opacity * 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Name label */}
      <Billboard position={[0, 0.95, 0]}>
        <Text
          fontSize={0.28}
          color={isFaded ? "#334455" : "#ccddff"}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000011"
        >
          {member.name.split(" ")[0]}
        </Text>
      </Billboard>
    </group>
  );
}
