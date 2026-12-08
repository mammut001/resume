import { ArchitectureContent } from "@/components/pipishrimp";

export const metadata = {
  title: "Architecture",
  description:
    "How PipiShrimp is put together: a Rust agent core, the pipishrimp CLI, and a Tauri desktop client.",
};

export default function ArchitecturePage() {
  return <ArchitectureContent />;
}
