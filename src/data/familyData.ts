export interface FamilyMember {
  id: string;
  name: string;
  photo: string;
  generation: number;
  parentIds: string[];
  spouseId?: string;
}

// Helper to generate avatar URLs
const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;

export const familyMembers: FamilyMember[] = [
  // Generation 0 — Great-Great-Grandparents
  { id: "gg1", name: "Albert Morgan", photo: avatar("albert"), generation: 0, parentIds: [] },
  { id: "gg2", name: "Eleanor Morgan", photo: avatar("eleanor"), generation: 0, parentIds: [], spouseId: "gg1" },
  { id: "gg3", name: "Henry Walsh", photo: avatar("henry"), generation: 0, parentIds: [] },
  { id: "gg4", name: "Margaret Walsh", photo: avatar("margaret"), generation: 0, parentIds: [], spouseId: "gg3" },
  { id: "gg5", name: "Thomas Reed", photo: avatar("thomas"), generation: 0, parentIds: [] },
  { id: "gg6", name: "Catherine Reed", photo: avatar("catherine"), generation: 0, parentIds: [], spouseId: "gg5" },

  // Generation 1 — Great-Grandparents
  { id: "g1", name: "William Morgan", photo: avatar("william"), generation: 1, parentIds: ["gg1", "gg2"] },
  { id: "g2", name: "Rose Walsh", photo: avatar("rose"), generation: 1, parentIds: ["gg3", "gg4"], spouseId: "g1" },
  { id: "g3", name: "Edward Morgan", photo: avatar("edward"), generation: 1, parentIds: ["gg1", "gg2"] },
  { id: "g4", name: "Clara Reed", photo: avatar("clara"), generation: 1, parentIds: ["gg5", "gg6"], spouseId: "g3" },
  { id: "g5", name: "Arthur Walsh", photo: avatar("arthur"), generation: 1, parentIds: ["gg3", "gg4"] },
  { id: "g6", name: "Edith Walsh", photo: avatar("edith"), generation: 1, parentIds: [], spouseId: "g5" },

  // Generation 2 — Grandparents
  { id: "gp1", name: "James Morgan", photo: avatar("james"), generation: 2, parentIds: ["g1", "g2"] },
  { id: "gp2", name: "Dorothy Morgan", photo: avatar("dorothy"), generation: 2, parentIds: [], spouseId: "gp1" },
  { id: "gp3", name: "Robert Morgan", photo: avatar("robert"), generation: 2, parentIds: ["g3", "g4"] },
  { id: "gp4", name: "Helen Morgan", photo: avatar("helen"), generation: 2, parentIds: [], spouseId: "gp3" },
  { id: "gp5", name: "Charles Walsh", photo: avatar("charles"), generation: 2, parentIds: ["g5", "g6"] },
  { id: "gp6", name: "Beatrice Walsh", photo: avatar("beatrice"), generation: 2, parentIds: [], spouseId: "gp5" },
  { id: "gp7", name: "George Morgan", photo: avatar("george"), generation: 2, parentIds: ["g1", "g2"] },
  { id: "gp8", name: "Lillian Morgan", photo: avatar("lillian"), generation: 2, parentIds: [], spouseId: "gp7" },

  // Generation 3 — Parents
  { id: "p1", name: "Richard Morgan", photo: avatar("richard"), generation: 3, parentIds: ["gp1", "gp2"] },
  { id: "p2", name: "Susan Walsh", photo: avatar("susan"), generation: 3, parentIds: ["gp5", "gp6"], spouseId: "p1" },
  { id: "p3", name: "David Morgan", photo: avatar("david"), generation: 3, parentIds: ["gp1", "gp2"] },
  { id: "p4", name: "Patricia Morgan", photo: avatar("patricia"), generation: 3, parentIds: [], spouseId: "p3" },
  { id: "p5", name: "Frank Morgan", photo: avatar("frank"), generation: 3, parentIds: ["gp3", "gp4"] },
  { id: "p6", name: "Nancy Morgan", photo: avatar("nancy"), generation: 3, parentIds: [], spouseId: "p5" },
  { id: "p7", name: "Harold Walsh", photo: avatar("harold"), generation: 3, parentIds: ["gp5", "gp6"] },
  { id: "p8", name: "Virginia Walsh", photo: avatar("virginia"), generation: 3, parentIds: [], spouseId: "p7" },
  { id: "p9", name: "Walter Morgan", photo: avatar("walter"), generation: 3, parentIds: ["gp7", "gp8"] },
  { id: "p10", name: "Ruth Morgan", photo: avatar("ruth"), generation: 3, parentIds: [], spouseId: "p9" },

  // Generation 4 — Current generation
  { id: "c1", name: "Michael Morgan", photo: avatar("michael"), generation: 4, parentIds: ["p1", "p2"] },
  { id: "c2", name: "Jennifer Morgan", photo: avatar("jennifer"), generation: 4, parentIds: [], spouseId: "c1" },
  { id: "c3", name: "Sarah Morgan", photo: avatar("sarah"), generation: 4, parentIds: ["p1", "p2"] },
  { id: "c4", name: "Daniel Morgan", photo: avatar("daniel"), generation: 4, parentIds: ["p3", "p4"] },
  { id: "c5", name: "Emily Morgan", photo: avatar("emily"), generation: 4, parentIds: ["p3", "p4"] },
  { id: "c6", name: "Andrew Morgan", photo: avatar("andrew"), generation: 4, parentIds: ["p5", "p6"] },
  { id: "c7", name: "Laura Morgan", photo: avatar("laura"), generation: 4, parentIds: ["p5", "p6"] },
  { id: "c8", name: "Kevin Walsh", photo: avatar("kevin"), generation: 4, parentIds: ["p7", "p8"] },
  { id: "c9", name: "Jessica Walsh", photo: avatar("jessica"), generation: 4, parentIds: ["p7", "p8"] },
  { id: "c10", name: "Brian Morgan", photo: avatar("brian"), generation: 4, parentIds: ["p9", "p10"] },
  { id: "c11", name: "Amanda Morgan", photo: avatar("amanda"), generation: 4, parentIds: ["p9", "p10"] },
  { id: "c12", name: "Rachel Morgan", photo: avatar("rachel"), generation: 4, parentIds: ["p1", "p2"] },

  // Generation 5 — Children / youngest
  { id: "gc1", name: "Ethan Morgan", photo: avatar("ethan"), generation: 5, parentIds: ["c1", "c2"] },
  { id: "gc2", name: "Olivia Morgan", photo: avatar("olivia"), generation: 5, parentIds: ["c1", "c2"] },
  { id: "gc3", name: "Noah Morgan", photo: avatar("noah"), generation: 5, parentIds: ["c4"] },
  { id: "gc4", name: "Sophia Morgan", photo: avatar("sophia"), generation: 5, parentIds: ["c6"] },
  { id: "gc5", name: "Liam Walsh", photo: avatar("liam"), generation: 5, parentIds: ["c8"] },
  { id: "gc6", name: "Mia Walsh", photo: avatar("mia"), generation: 5, parentIds: ["c8"] },
  { id: "gc7", name: "Aiden Morgan", photo: avatar("aiden"), generation: 5, parentIds: ["c10"] },
  { id: "gc8", name: "Isabella Morgan", photo: avatar("isabella"), generation: 5, parentIds: ["c10"] },
  { id: "gc9", name: "Lucas Morgan", photo: avatar("lucas"), generation: 5, parentIds: ["c1", "c2"] },
  { id: "gc10", name: "Charlotte Morgan", photo: avatar("charlotte"), generation: 5, parentIds: ["c4"] },
];

// Pre-compute relationships
export function getRelatives(memberId: string) {
  const member = familyMembers.find((m) => m.id === memberId);
  if (!member) return { parents: [], children: [], spouse: undefined };

  const parents = familyMembers.filter((m) => member.parentIds.includes(m.id));
  const children = familyMembers.filter((m) => m.parentIds.includes(memberId));
  const spouse = member.spouseId
    ? familyMembers.find((m) => m.id === member.spouseId)
    : familyMembers.find((m) => m.spouseId === memberId);

  return { parents, children, spouse };
}

export function getConnectedIds(memberId: string): Set<string> {
  const { parents, children, spouse } = getRelatives(memberId);
  const ids = new Set<string>([memberId]);
  parents.forEach((p) => ids.add(p.id));
  children.forEach((c) => ids.add(c.id));
  if (spouse) ids.add(spouse.id);
  return ids;
}

export interface Connection {
  from: string;
  to: string;
  type: "parent-child" | "spouse";
}

export function getConnections(): Connection[] {
  const connections: Connection[] = [];
  const seen = new Set<string>();

  for (const member of familyMembers) {
    // Parent-child connections
    for (const parentId of member.parentIds) {
      const key = `${parentId}-${member.id}`;
      if (!seen.has(key)) {
        seen.add(key);
        connections.push({ from: parentId, to: member.id, type: "parent-child" });
      }
    }
    // Spouse connections
    if (member.spouseId) {
      const key = [member.id, member.spouseId].sort().join("-");
      if (!seen.has(key)) {
        seen.add(key);
        connections.push({ from: member.id, to: member.spouseId, type: "spouse" });
      }
    }
  }

  return connections;
}

// Position nodes in 3D space by generation
export function getNodePositions(): Map<string, [number, number, number]> {
  const positions = new Map<string, [number, number, number]>();
  const generationGroups = new Map<number, FamilyMember[]>();

  for (const member of familyMembers) {
    if (!generationGroups.has(member.generation)) {
      generationGroups.set(member.generation, []);
    }
    generationGroups.get(member.generation)!.push(member);
  }

  const maxGen = Math.max(...Array.from(generationGroups.keys()));

  for (const [gen, members] of generationGroups) {
    const y = (maxGen / 2 - gen) * 5; // vertical spacing
    const count = members.length;
    const radius = Math.max(count * 1.8, 4);

    members.forEach((member, i) => {
      const angle = (i / count) * Math.PI * 2;
      const jitterX = (Math.random() - 0.5) * 1.2;
      const jitterZ = (Math.random() - 0.5) * 1.2;
      const x = Math.cos(angle) * radius + jitterX;
      const z = Math.sin(angle) * radius + jitterZ;
      positions.set(member.id, [x, y, z]);
    });
  }

  return positions;
}
