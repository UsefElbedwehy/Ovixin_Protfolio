"use client";

import { usePathname } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";

export function AdminChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#09090B", color: "#fff" }}>
      <AdminSidebar />
      <main style={{ flex: 1, padding: 32, maxWidth: 960 }}>{children}</main>
    </div>
  );
}
