export type VaStatus = "active" | "on-leave" | "inactive";

export interface VirtualAssistant {
  id: string;
  angelId: string;
  username: string;
  passwordHash: string;
  name: string;
  email: string;
  role: string;
  team: string;
  client: string;
  startDate: string;
  status: VaStatus;
  location: string;
  avatarColor: string;
}

export interface PublicVaProfile {
  id: string;
  angelId: string;
  username: string;
  name: string;
  email: string;
  role: string;
  team: string;
  client: string;
  startDate: string;
  status: VaStatus;
  location: string;
  avatarColor: string;
}

export type ResourceCategory =
  | "Getting Started"
  | "Policies & Compliance"
  | "Training & Development"
  | "Tools & Software"
  | "Payroll & Benefits"
  | "Templates & Guides"
  | "Support & Contacts";

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  url: string;
  tags: string[];
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  date: string;
  pinned?: boolean;
}

export interface SessionPayload {
  vaId: string;
  angelId: string;
  name: string;
  iat: number;
  exp: number;
}
