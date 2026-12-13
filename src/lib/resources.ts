import type { ResourceRef } from "./types";

export const VERIFIED_RESOURCES: ResourceRef[] = [
  {
    id: "er-112",
    name: "National Emergency Number (ERSS)",
    number: "112",
    category: "Emergency",
    description:
      "Single unified emergency response helpline across India for Police, Fire, and Ambulance dispatch.",
    sourceLabel: "112.gov.in (MHA India)",
    sourceUrl: "https://112.gov.in",
    coverage: "Pan-India (24×7)",
  },
  {
    id: "med-108",
    name: "Emergency Ambulance & Trauma",
    number: "108",
    category: "Medical",
    description:
      "24×7 emergency medical transport and pre-hospital trauma stabilization service across participating states.",
    sourceLabel: "National Health Mission",
    sourceUrl: "https://nhm.gov.in",
    coverage: "Participating states",
  },
  {
    id: "fire-101",
    name: "Fire & Rescue Services",
    number: "101",
    category: "Fire",
    description:
      "Direct dispatch line for active structural fires, smoke hazards, gas leaks, and trapped occupants.",
    sourceLabel: "NDMA Fire Safety",
    sourceUrl: "https://ndma.gov.in",
    coverage: "Pan-India (routed via 112)",
  },
  {
    id: "pol-100",
    name: "Police Control Room",
    number: "100",
    category: "Police",
    description:
      "Immediate law enforcement, traffic accident cordoning, and public safety response.",
    sourceLabel: "Ministry of Home Affairs",
    sourceUrl: "https://www.mha.gov.in",
    coverage: "Pan-India (routed via 112)",
  },
  {
    id: "ndma-1078",
    name: "NDMA Disaster Helpline",
    number: "1078",
    category: "Disaster",
    description:
      "National Disaster Management Authority control room for floods, earthquakes, heatwaves, and severe weather.",
    sourceLabel: "ndma.gov.in",
    sourceUrl: "https://ndma.gov.in",
    coverage: "Pan-India (011-1078 outside Delhi)",
  },
  {
    id: "women-1091",
    name: "Women Helpline",
    number: "1091",
    category: "Support",
    description:
      "24×7 emergency assistance and distress support for women across India (also reachable via 112).",
    sourceLabel: "MWCD India",
    sourceUrl: "https://wcd.nic.in",
    coverage: "Pan-India (integrated with 112)",
  },
];

export function getResourceById(id: string): ResourceRef | undefined {
  return VERIFIED_RESOURCES.find((r) => r.id === id);
}

export function getResourcesByIds(ids: string[]): ResourceRef[] {
  const matched = ids
    .map((id) => getResourceById(id))
    .filter((r): r is ResourceRef => Boolean(r));
  if (matched.length > 0) return matched;
  return [VERIFIED_RESOURCES[0], VERIFIED_RESOURCES[1]];
}
