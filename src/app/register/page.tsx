import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Registrarse",
};

export default function RegisterPage() {
  return (
    <PageShell
      title="Registrarse"
      description="Creá una cuenta para empezar a jugar."
    />
  );
}
