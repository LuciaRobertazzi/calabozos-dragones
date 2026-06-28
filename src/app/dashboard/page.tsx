import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Panel",
};

export default function DashboardPage() {
  return (
    <PageShell
      title="Panel"
      description="Resumen de tu campaña y actividad reciente."
    />
  );
}
