"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, Layers, Briefcase, Settings, 
  LogOut, ChevronRight, FileText, Users, CreditCard, 
  MessageSquare, Shield, Activity
} from "lucide-react";

// Definisi Menu Structure (SUDAH DIPERBAIKI PATH-NYA)
const menuGroups = [
  {
    label: "Main",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    ]
  },
  {
    label: "Content & Marketing",
    items: [
      { name: "Hero & Pages", icon: Layers, path: "/admin/hero" }, // Path disesuaikan
      { name: "Portfolio", icon: Briefcase, path: "/admin/portfolio" },
      { name: "Testimonials", icon: MessageSquare, path: "/admin/testimonials" },
    ]
  },
  {
    label: "Business Operations",
    items: [
      // 👇👇 PATH YANG PENTING BRO 👇👇
      { name: "Clients CRM", icon: Users, path: "/admin/clients" }, 
      { name: "Projects", icon: FileText, path: "/admin/projects" },
      { name: "Invoices", icon: CreditCard, path: "/admin/invoices" },
    ]
  },
  {
    label: "System",
    items: [
      { name: "Access & Roles", icon: Shield, path: "/admin/roles" },
      { name: "Audit Logs", icon: Activity, path: "/admin/audit-logs" },
      { name: "Settings", icon: Settings, path: "/admin/settings" },
    ]
  }
];

interface SidebarProps {
  isOpen: boolean;
}

export default function AdminSidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside 
      initial={{ width: 280 }}
      animate={{ width: isOpen ? 280 : 80 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} 
      className="fixed md:relative z-50 h-screen bg-white border-r border-neutral-200 flex flex-col overflow-hidden"
    >
      {/* --- LOGO AREA --- */}
      <div className={`h-20 flex items-center ${isOpen ? "px-8" : "justify-center"} border-b border-neutral-100`}>
         <div className="w-9 h-9 bg-black rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-black/20">
            <div className="grid grid-cols-2 gap-0.5">
               {[1,2,3,4].map(i => <motion.div key={i} layoutId={`logo-${i}`} className="w-1.5 h-1.5 bg-white rounded-full" />)}
            </div>
         </div>
         <AnimatePresence>
           {isOpen && (
             <motion.div 
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -10 }}
               className="ml-3"
             >
               <span className="font-bold text-xl tracking-tight text-neutral-900">Vexity<span className="text-neutral-400 font-normal">Core</span></span>
             </motion.div>
           )}
         </AnimatePresence>
      </div>

      {/* --- SCROLLABLE MENU --- */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
        {menuGroups.map((group, groupIdx) => (
          <div key={groupIdx}>
            {isOpen && (
              <motion.h3 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3 px-2"
              >
                {group.label}
              </motion.h3>
            )}
            
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link key={item.path} href={item.path}>
                    <div className={`
                      flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group relative overflow-hidden
                      ${isActive ? "bg-black text-white shadow-md shadow-black/10" : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"}
                      ${!isOpen && "justify-center px-0 py-3"}
                    `}>
                      <item.icon size={20} className={`shrink-0 relative z-10 transition-colors ${isActive ? "text-white" : "text-neutral-500 group-hover:text-black"}`} />
                      
                      {isOpen && (
                        <motion.span 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-sm font-medium relative z-10 whitespace-nowrap"
                        >
                          {item.name}
                        </motion.span>
                      )}
                      
                      {isActive && isOpen && (
                        <ChevronRight size={14} className="ml-auto opacity-60 relative z-10" />
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* --- FOOTER / LOGOUT --- */}
      <div className="p-4 border-t border-neutral-100">
         <button className={`flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-50 hover:text-red-600 text-neutral-500 transition-colors group ${!isOpen && "justify-center"}`}>
            <LogOut size={20} className="group-hover:text-red-600 transition-colors" />
            {isOpen && <span className="text-sm font-medium">Sign Out</span>}
         </button>
      </div>
    </motion.aside>
  );
}