import { useState, useCallback } from "react";
import FamilyTreeScene from "@/components/family-tree/FamilyTreeScene";
import SearchOverlay from "@/components/family-tree/SearchOverlay";
import DetailPanel from "@/components/family-tree/DetailPanel";
import { getNodePositions } from "@/data/familyData";

const Index = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const focusPosition = selectedId
    ? (getNodePositions().get(selectedId) ?? null)
    : null;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <FamilyTreeScene
        selectedId={selectedId}
        onSelectPerson={handleSelect}
        focusPosition={focusPosition}
      />

      <SearchOverlay onSelectPerson={handleNavigate} />

      {selectedId && (
        <DetailPanel
          memberId={selectedId}
          onClose={() => setSelectedId(null)}
          onNavigate={handleNavigate}
        />
      )}

      {/* Title */}
      <div className="absolute bottom-4 left-4 z-10">
        <h1 className="text-lg font-light tracking-widest text-white/30">
          3D FAMILY TREE
        </h1>
        <p className="text-white/30">
          Only showing direct family members. Click on a person to see details
          and connections. Use mouse to rotate and zoom.
        </p>
      </div>
    </div>
  );
};

export default Index;
