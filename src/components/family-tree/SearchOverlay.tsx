import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { familyMembers, getNodePositions } from "@/data/familyData";

interface SearchOverlayProps {
  onSelectPerson: (id: string) => void;
}

export default function SearchOverlay({ onSelectPerson }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return familyMembers.filter((m) =>
      m.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="absolute top-4 left-4 z-10 w-72">
      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/60 px-3 py-2 backdrop-blur-md">
        <Search className="h-4 w-4 text-cyan-400" />
        <input
          type="text"
          placeholder="Search family member..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
        />
        {query && (
          <button onClick={() => { setQuery(""); setOpen(false); }}>
            <X className="h-4 w-4 text-white/50 hover:text-white" />
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="mt-1 max-h-60 overflow-auto rounded-lg border border-white/10 bg-black/80 backdrop-blur-md">
          {results.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                onSelectPerson(m.id);
                setQuery("");
                setOpen(false);
              }}
              className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm text-white/80 hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors"
            >
              <img
                src={m.photo}
                alt={m.name}
                className="h-7 w-7 rounded-full border border-cyan-500/30"
              />
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
