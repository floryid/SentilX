import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import { SidebarProvider } from '@/context/SidebarContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
        <Sidebar />
        <TopBar />
        <main className="md:pl-64 pl-0 pt-16 min-h-screen transition-[padding] duration-300">
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
