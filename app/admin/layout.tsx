"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FolderOpen, 
  Users, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Bell
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard, path: "/admin" },
    { name: "Projects", icon: FolderOpen, path: "/admin/projects" },
    { name: "Clients", icon: Users, path: "/admin/clients" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-slate-900">
      
      {/* --- SIDEBAR (Desktop & Mobile Wrapper) --- */}
      <motion.aside 
        initial={{ width: 280 }}
        animate={{ width: isSidebarOpen ? 280 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed md:relative z-40 h-screen bg-black text-white flex flex-col overflow-hidden shadow-2xl ${isSidebarOpen ? "w-[280px]" : "w-0"}`}
      >
        {/* Logo Area */}
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shrink-0">
             <div className="grid grid-cols-2 gap-0.5">
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
             </div>
          </div>
          <span className="font-bold text-xl tracking-tight whitespace-nowrap">
            Vexity<span className="text-gray-400 font-normal">Admin</span>
          </span>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <div className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer group
                  ${isActive ? "bg-white text-black font-bold shadow-lg" : "text-gray-400 hover:bg-white/10 hover:text-white"}
                `}>
                  <item.icon size={20} className={isActive ? "text-black" : "text-gray-400 group-hover:text-white"} />
                  <span className="whitespace-nowrap">{item.name}</span>
                </div>
              </Link>
            )
          })}
        </nav>

        {/* User Profile / Logout Bottom */}
        <div className="p-4 border-t border-white/10">
           <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-red-500/10 hover:text-red-400 transition-colors cursor-pointer group">
              <LogOut size={20} className="text-gray-400 group-hover:text-red-400" />
              <span className="text-sm font-medium text-gray-400 group-hover:text-red-400 whitespace-nowrap">Sign Out</span>
           </div>
        </div>
      </motion.aside>


      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
             <button 
               onClick={() => setSidebarOpen(!isSidebarOpen)}
               className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
             >
               <Menu size={24} className="text-gray-600" />
             </button>
             <h1 className="text-xl font-bold text-gray-800 hidden md:block">Dashboard</h1>
          </div>

          <div className="flex items-center gap-6">
             {/* Notif */}
             <div className="relative cursor-pointer">
                <Bell size={22} className="text-gray-500 hover:text-black transition-colors" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white" />
             </div>
             
             {/* Profile Avatar */}
             <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
                <div className="text-right hidden md:block">
                   <p className="text-sm font-bold text-gray-900">Admin Arsya</p>
                   <p className="text-xs text-gray-500">Super Admin</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold">
                   A
                </div>
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10">
           {children}
        </main>

      </div>
    </div>
  );
}