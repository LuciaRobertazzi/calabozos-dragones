import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Magia",
};

export default function MagicPage() {
  return (
    <PageShell
      title="Magia"
      description="Hechizos, conjuros y recursos mágicos."
    />
  );
}
