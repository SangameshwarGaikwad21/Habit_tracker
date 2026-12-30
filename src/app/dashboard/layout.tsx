
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden lg:flex-row">
      {/* RESPONSIVE SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main
        className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto p-4 transition-colors duration-300 sm:p-5 md:p-6 lg:p-8 lg:pl-6"
        style={{
          backgroundColor: "#FFF7F1",
          color: "var(--text-primary)",
        }}
      >
        {children}
      </main>
    </div>
  );
}
