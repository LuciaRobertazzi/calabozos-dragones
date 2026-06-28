import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Sesiones",
};

export default function SessionsPage() {
  return (
    <PageShell
      title="Sesiones"
      description="Historial y próximas sesiones de juego."
    />
  );
}
