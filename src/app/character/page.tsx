import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Personaje",
};

export default function CharacterPage() {
  return (
    <PageShell
      title="Personaje"
      description="Ficha, atributos y progreso de tu personaje."
    />
  );
}
