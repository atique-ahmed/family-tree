import { X } from "lucide-react";
import { familyMembers, getRelatives, type FamilyMember } from "@/data/familyData";

interface DetailPanelProps {
  memberId: string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

function RelationChip({ member, label, onClick }: { member: FamilyMember; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-white/80 hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors"
    >
      <img src={member.photo} alt={member.name} className="h-6 w-6 rounded-full border border-cyan-500/30" />
      <div>
        <div className="text-xs text-white/40">{label}</div>
        <div>{member.name}</div>
      </div>
    </button>
  );
}

export default function DetailPanel({ memberId, onClose, onNavigate }: DetailPanelProps) {
  const member = familyMembers.find((m) => m.id === memberId);
  if (!member) return null;

  const { parents, children, spouse } = getRelatives(memberId);

  return (
    <div className="absolute right-0 top-0 bottom-0 z-20 w-80 border-l border-white/10 bg-black/70 backdrop-blur-xl animate-in slide-in-from-right duration-300">
      <div className="flex h-full flex-col p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src={member.photo}
              alt={member.name}
              className="h-14 w-14 rounded-full border-2 border-cyan-400/50 shadow-lg shadow-cyan-500/20"
            />
            <div>
              <h2 className="text-lg font-semibold text-white">{member.name}</h2>
              <p className="text-xs text-cyan-400/70">Generation {member.generation}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/40 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Relationships */}
        <div className="flex-1 space-y-4 overflow-auto">
          {spouse && (
            <div>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-pink-400/70">Spouse</h3>
              <RelationChip member={spouse} label="Partner" onClick={() => onNavigate(spouse.id)} />
            </div>
          )}

          {parents.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-cyan-400/70">Parents</h3>
              <div className="space-y-1.5">
                {parents.map((p) => (
                  <RelationChip key={p.id} member={p} label="Parent" onClick={() => onNavigate(p.id)} />
                ))}
              </div>
            </div>
          )}

          {children.length > 0 && (
            <div>
              <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-green-400/70">Children</h3>
              <div className="space-y-1.5">
                {children.map((c) => (
                  <RelationChip key={c.id} member={c} label="Child" onClick={() => onNavigate(c.id)} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
