import bcrypt from "bcryptjs";
import type { VirtualAssistant } from "@/types";

/**
 * Demo seed data for Active VAs.
 *
 * In production this would be replaced by a real database (e.g. Postgres)
 * and the Angel ID / VA records would sync from the HR system. Passwords
 * below are demo-only and are hashed at server startup, never stored or
 * shipped in plaintext to the client.
 */
interface SeedVa extends Omit<VirtualAssistant, "passwordHash"> {
  demoPassword: string;
}

const SEED_VAS: SeedVa[] = [
  {
    id: "va-001",
    angelId: "AGL-10234",
    username: "maria.santos",
    demoPassword: "Angel@2026",
    name: "Maria Santos",
    email: "maria.santos@outsourcingangel.com.au",
    role: "Executive Virtual Assistant",
    team: "Client Success - Pod 3",
    client: "Bright Path Realty",
    startDate: "2023-02-13",
    status: "active",
    location: "Manila, Philippines",
    avatarColor: "#2563eb",
  },
  {
    id: "va-002",
    angelId: "AGL-10456",
    username: "juan.delacruz",
    demoPassword: "Angel@2026",
    name: "Juan Dela Cruz",
    email: "juan.delacruz@outsourcingangel.com.au",
    role: "Marketing Virtual Assistant",
    team: "Growth Pod",
    client: "Summit Dental Group",
    startDate: "2022-08-01",
    status: "active",
    location: "Cebu, Philippines",
    avatarColor: "#059669",
  },
  {
    id: "va-003",
    angelId: "AGL-10789",
    username: "angel.reyes",
    demoPassword: "Angel@2026",
    name: "Angel Reyes",
    email: "angel.reyes@outsourcingangel.com.au",
    role: "Bookkeeping Virtual Assistant",
    team: "Finance Pod",
    client: "Harborline Logistics",
    startDate: "2024-05-20",
    status: "active",
    location: "Davao, Philippines",
    avatarColor: "#d97706",
  },
  {
    id: "va-004",
    angelId: "AGL-11021",
    username: "grace.villanueva",
    demoPassword: "Angel@2026",
    name: "Grace Villanueva",
    email: "grace.villanueva@outsourcingangel.com.au",
    role: "Customer Support VA",
    team: "Client Success - Pod 1",
    client: "Northline Insurance",
    startDate: "2021-11-08",
    status: "on-leave",
    location: "Iloilo, Philippines",
    avatarColor: "#be185d",
  },
];

function buildDirectory(): VirtualAssistant[] {
  return SEED_VAS.map(({ demoPassword, ...va }) => ({
    ...va,
    passwordHash: bcrypt.hashSync(demoPassword, 10),
  }));
}

// Computed once per server process, mirroring how a real user table would
// be loaded and cached from a database.
export const VAS: VirtualAssistant[] = buildDirectory();

export function findVaByUsername(username: string): VirtualAssistant | undefined {
  return VAS.find((va) => va.username.toLowerCase() === username.toLowerCase());
}

export function findVaById(id: string): VirtualAssistant | undefined {
  return VAS.find((va) => va.id === id);
}

export function toPublicProfile(va: VirtualAssistant) {
  const { passwordHash, ...publicProfile } = va;
  return publicProfile;
}
