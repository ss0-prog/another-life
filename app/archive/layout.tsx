import type { Metadata } from "next";

export const metadata: Metadata = { title: "誰かの人生", description: "ほかの人が公開したシミュレート結果です。", alternates: { canonical: "/archive" } };

export default function ArchiveLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
