import { useCallback, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import PersonNode from "./PersonNode";
import ConnectionLine from "./ConnectionLine";
import Particles from "./Particles";
import {
  familyMembers,
  getConnections,
  getNodePositions,
  getConnectedIds,
} from "@/data/familyData";

interface FamilyTreeSceneProps {
  selectedId: string | null;
  onSelectPerson: (id: string | null) => void;
  focusPosition: [number, number, number] | null;
}

function SceneContent({
  selectedId,
  onSelectPerson,
}: Omit<FamilyTreeSceneProps, "focusPosition">) {
  const positions = useMemo(() => getNodePositions(), []);
  const connections = useMemo(() => getConnections(), []);
  const connectedIds = useMemo(
    () => (selectedId ? getConnectedIds(selectedId) : null),
    [selectedId],
  );

  const handleClick = useCallback(
    (id: string) => {
      onSelectPerson(selectedId === id ? null : id);
    },
    [selectedId, onSelectPerson],
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 20, 10]} intensity={0.8} color="#4488ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#0044aa" />

      <Particles />

      {connections.map((conn) => {
        const fromPos = positions.get(conn.from);
        const toPos = positions.get(conn.to);
        if (!fromPos || !toPos) return null;

        const isHighlighted =
          connectedIds !== null &&
          connectedIds.has(conn.from) &&
          connectedIds.has(conn.to);
        const isFaded = connectedIds !== null && !isHighlighted;

        return (
          <ConnectionLine
            key={`${conn.from}-${conn.to}`}
            connection={conn}
            fromPos={fromPos}
            toPos={toPos}
            isHighlighted={isHighlighted}
            isFaded={isFaded}
          />
        );
      })}

      {familyMembers.map((member) => {
        const pos = positions.get(member.id);
        if (!pos) return null;

        const isSelected = selectedId === member.id;
        const isHighlighted =
          connectedIds !== null && connectedIds.has(member.id);
        const isFaded = connectedIds !== null && !isHighlighted;

        return (
          <PersonNode
            key={member.id}
            member={member}
            position={pos}
            isSelected={isSelected}
            isHighlighted={isHighlighted}
            isFaded={isFaded}
            onClick={handleClick}
          />
        );
      })}
    </>
  );
}

export default function FamilyTreeScene({
  selectedId,
  onSelectPerson,
}: FamilyTreeSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 5, 25], fov: 55 }}
      style={{
        background:
          "linear-gradient(180deg, #020815 0%, #0a1628 50%, #061020 100%)",
      }}
      onPointerMissed={() => onSelectPerson(null)}
    >
      <OrbitControls
        enableDamping
        dampingFactor={0.08}
        minDistance={5}
        maxDistance={60}
        autoRotate
        autoRotateSpeed={0.3}
      />
      <SceneContent selectedId={selectedId} onSelectPerson={onSelectPerson} />
    </Canvas>
  );
}
