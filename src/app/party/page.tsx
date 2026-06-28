import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Grupo",
};

export default function PartyPage() {
  return (
    <PageShell
      title="Grupo"
      description="Miembros del grupo y estado del party."
    />
  );
}
