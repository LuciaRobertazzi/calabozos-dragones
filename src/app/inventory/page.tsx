import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Inventario",
};

export default function InventoryPage() {
  return (
    <PageShell
      title="Inventario"
      description="Objetos, equipo y tesoro del personaje."
    />
  );
}
