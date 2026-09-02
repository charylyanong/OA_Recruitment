import Navbar from "@/components/Navbar";
import type { PublicVaProfile } from "@/types";

export default function AppShell({
  va,
  children,
}: {
  va: PublicVaProfile;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Navbar va={va} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
