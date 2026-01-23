"use client";
import { useState } from "react"; // useEffect dihapus biar gak auto-redirect
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, FolderOpen, Receipt, Users, 
  Settings, ShieldAlert, LogOut, Bell, Search, 
  PanelLeftClose, PanelLeftOpen 
} from "lucide-react";

// Kita tidak butuh import supabase dulu di mode "Unprotected" ini
// import { supabase } from "@/lib/supabase"; 

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  // --- STATE USER DATA (STATIC MODE) ---
  // Kita hardcode dulu biar gak loading terus
  const [userName] = useState("Arsya (Dev)");
  const [userInitial] = useState("A");
  const [userRole] = useState("Super Admin");

  // --- LOGIC PROTEKSI DIHAPUS (useEffect) ---
  // Bagian useEffect yang bikin "muter-muter" sudah dibuang.
  // Sekarang dashboard ini bebas akses.

  // --- HANDLE LOGOUT SIMPEL ---
  const handleLogout = async () => {
    // Kita bypass fungsi supabase.signOut() biar gak error
    // Langsung paksa pindah halaman aja
    router.push("/login");
  };

  // --- CONFIG MENU SIDEBAR ---
  const sidebarMenu = [
    { title: "Dashboard", icon: LayoutDashboard, href: "/admin" },
    
    // CONTENT
    { title: "Hero & Pages", icon: FolderOpen, href: "/admin/hero", section: "Content & Marketing" },
    { title: "Portfolio", icon: FolderOpen, href: "/admin/portfolio" },
    { title: "Testimonials", icon: FolderOpen, href: "/admin/testimonials" },
    
    // OPERATIONS
    { title: "Clients CRM", icon: Users, href: "/admin/clients", section: "Business Operations" },
    { title: "Projects", icon: FolderOpen, href: "/admin/projects" },
    { title: "Invoices", icon: Receipt, href: "/admin/invoices" },
    
    // SYSTEM
    { title: "Access & Roles", icon: Users, href: "/admin/roles", section: "System" },
    { title: "Audit Logs", icon: ShieldAlert, href: "/admin/audit-logs" },
    { title: "Settings", icon: Settings, href: "/admin/settings" },
  ];

  const getPageTitle = () => {
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1];
    if (!lastSegment || lastSegment === "admin") return "Overview";
    return lastSegment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex font-sans text-neutral-900 selection:bg-black selection:text-white">
      
      {/* 1. SIDEBAR COMPONENT */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-neutral-200 transition-all duration-300 transform 
        ${isSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full w-0 md:translate-x-0 md:w-0 md:overflow-hidden"} 
        md:relative`}
      >
         <div className="h-full flex flex-col w-64"> 
            {/* Logo Area */}
            <div className="h-20 flex items-center px-6 border-b border-neutral-100">
               <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold mr-3 shadow-lg shadow-neutral-200">V</div>
               <span className="font-bold text-lg tracking-tight">Vexity<span className="text-neutral-400 font-medium">Core</span></span>
            </div>

            {/* Menu Scroll Area */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
               {sidebarMenu.map((item, index) => {
                 const isActive = pathname === item.href;
                 return (
                   <div key={index}>
                     {item.section && (
                       <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-6 mb-3 px-3">
                         {item.section}
                       </p>
                     )}
                     <Link href={item.href}>
                       <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                         isActive 
                           ? "bg-black text-white shadow-lg shadow-black/20" 
                           : "text-neutral-500 hover:bg-neutral-50 hover:text-black"
                       }`}>
                         <item.icon size={18} className={isActive ? "text-white" : "text-neutral-400 group-hover:text-black transition-colors"} />
                         {item.title}
                       </div>
                     </Link>
                   </div>
                 );
               })}
            </nav>

            {/* Footer Logout */}
            <div className="p-4 border-t border-neutral-100 bg-neutral-50/50">
               <button 
                 onClick={handleLogout} 
                 className="flex items-center gap-3 px-3 py-2.5 w-full text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
               >
                  <LogOut size={18} /> Logout (Dev)
               </button>
            </div>
         </div>
      </aside>

      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative transition-all duration-300">
        
        {/* --- TOP HEADER --- */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-neutral-200/60 flex items-center justify-between px-6 sticky top-0 z-40 shadow-sm">
           
           <div className="flex items-center gap-4">
             <button 
               onClick={() => setSidebarOpen(!isSidebarOpen)} 
               className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-500 transition-colors"
             >
               {isSidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
             </button>
             
             <div className="hidden md:flex flex-col">
               <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Admin Panel</span>
               <h1 className="text-lg font-bold text-neutral-900 leading-none">{getPageTitle()}</h1>
             </div>
           </div>

           <div className="flex items-center gap-3 md:gap-6">
             <div className="hidden md:flex items-center gap-2 bg-neutral-100/50 px-3 py-2 rounded-xl border border-transparent focus-within:border-neutral-200 focus-within:bg-white transition-all w-64 group">
                <Search size={16} className="text-neutral-400 group-focus-within:text-black" />
                <input 
                  type="text" 
                  placeholder="Type to search..." 
                  className="bg-transparent text-sm w-full outline-none placeholder:text-neutral-400 font-medium"
                />
                <span className="text-[10px] bg-white px-1.5 py-0.5 rounded border border-neutral-200 text-neutral-400 font-mono shadow-sm">⌘K</span>
             </div>

             <div className="h-6 w-px bg-neutral-200 hidden md:block"></div>

             <button className="relative p-2.5 hover:bg-neutral-100 rounded-xl transition-colors text-neutral-500">
                <Bell size={20} />
                <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             
             <div className="flex items-center gap-3 cursor-pointer hover:bg-neutral-50 p-1.5 pr-3 rounded-full border border-transparent hover:border-neutral-200 transition-all">
                <div className="w-9 h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-neutral-200 ring-2 ring-white uppercase">
                   {userInitial}
                </div>
                <div className="hidden md:block text-left leading-tight">
                   <p className="text-sm font-bold text-neutral-900">{userName}</p>
                   <p className="text-[10px] font-medium text-neutral-500">{userRole}</p>
                </div>
             </div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth bg-[#FAFAFA]">
           {children}
        </main>
      </div>
    </div>
  );
}