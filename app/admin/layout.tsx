import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { template: "%s | Mlimani Admin", default: "Mlimani Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mist flex flex-col">
      {children}
    </div>
  );
}
