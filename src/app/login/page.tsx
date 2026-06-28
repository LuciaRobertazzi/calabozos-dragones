import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Iniciar sesión",
};

export default function LoginPage() {
  return (
    <PageShell
      title="Iniciar sesión"
      description="Accedé a tu cuenta para continuar la aventura."
    />
  );
}
