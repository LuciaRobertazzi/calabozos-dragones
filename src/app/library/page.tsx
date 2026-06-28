import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Biblioteca",
};

export default function LibraryPage() {
  return (
    <PageShell
      title="Biblioteca"
      description="Reglas, bestiario y material de referencia."
    />
  );
}
