import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Configuración",
};

export default function SettingsPage() {
  return (
    <PageShell
      title="Configuración"
      description="Preferencias de cuenta y de la aplicación."
    />
  );
}
