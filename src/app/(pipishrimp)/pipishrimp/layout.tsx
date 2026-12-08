import { PipishrimpShell } from "@/components/pipishrimp/Shell";

export default function PipishrimpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PipishrimpShell>{children}</PipishrimpShell>;
}
