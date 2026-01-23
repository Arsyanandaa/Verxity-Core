"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  TrendingUp, Package, ArrowUpRight, ArrowDownRight, 
  Clock, Server, Activity, Zap, Plus, Users, Mail, Building2 // Tambah Icon
} from "lucide-react";
import { supabase } from "@/lib/supabase"; 

// --- TIPE DATA ---
type Project = {
  id: string;
  name: string;
  client: string | null;
  status: string;
  deadline: string | null;
  created_at: string;
};

type Log = {
  id: string;
  user_name: string | null;
  action: string;
  target_name: string | null;
  created_at: string;
};

type Client = {
  id: string;
  name: string;
  company: string | null;
  email: string | null;
  status: string;
  created_at: string;
};

interface StatCardProps {
  label: string;
  value: string | number;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType; 
  dark?: boolean;
  delay: number;
}

// --- COMPONENTS ---

const StatCard = ({ label, value, change, trend, icon: Icon, dark = false, delay }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`p-6 rounded-2xl border flex flex-col justify-between h-40 relative overflow-hidden group hover:shadow-md transition-all
      ${dark ? "bg-neutral-900 text-white border-neutral-900" : "bg-white border-neutral-200 text-neutral-900"}
    `}
  >
    <div className="flex justify-between items-start z-10">
      <div className={`p-2.5 rounded-xl ${dark ? "bg-white/10" : "bg-neutral-100"}`}>
        <Icon size={20} className={dark ? "text-white" : "text-neutral-600"} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border
        ${trend === "up" 
          ? (dark ? "bg-green-500/20 text-green-400 border-green-500/20" : "bg-green-50 text-green-700 border-green-100") 
          : (dark ? "bg-red-500/20 text-red-400 border-red-500/20" : "bg-red-50 text-red-700 border-red-100")
        }
      `}>
        {trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {change}
      </div>
    </div>
    <div className="z-10">
      <h3 className="text-3xl font-bold tracking-tight mb-1">{value}</h3>
      <p className={`text-sm font-medium ${dark ? "text-neutral-400" : "text-neutral-500"}`}>{label}</p>
    </div>
    <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500`}>
       <Icon size={120} />
    </div>
  </motion.div>
);

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    "Completed": "bg-green-50 text-green-700 border-green-200",
    "In Progress": "bg-black text-white border-black",
    "Maintenance": "bg-neutral-100 text-neutral-600 border-neutral-200",
    "Active": "bg-blue-50 text-blue-700 border-blue-200", // Style baru buat Client Active
    "Inactive": "bg-neutral-100 text-neutral-500 border-neutral-200"
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${styles[status] || "bg-neutral-100 text-neutral-600 border-neutral-200"}`}>
      {status}
    </span>
  );
};

// --- MAIN PAGE ---

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [recentClients, setRecentClients] = useState<Client[]>([]); // ✅ State baru
  const [logs, setLogs] = useState<Log[]>([]); 
  const [clientCount, setClientCount] = useState(0); 
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Projects
        const { data: projectData } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        // 2. Activity Logs
        const { data: logData } = await supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6);

        // 3. Client Count
        const { count: clientsTotal } = await supabase
          .from('clients')
          .select('*', { count: 'exact', head: true });

        // 4. ✅ Recent Clients (Fetch list client terbaru)
        const { data: clientData } = await supabase
          .from('clients')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        setProjects((projectData as Project[]) || []);
        setLogs((logData as Log[]) || []);
        setRecentClients((clientData as Client[]) || []);
        setClientCount(clientsTotal || 0);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatRelativeTime = (dateString: string) => {
    const now = new Date();
    const past = new Date(dateString);
    const diffInMs = now.getTime() - past.getTime();
    const diffInMins = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMins < 1) return "Just now";
    if (diffInMins < 60) return `${diffInMins}m ago`;
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${diffInDays}d ago`;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  };

  const chartData = [35, 60, 45, 80, 55, 70, 40, 90, 65, 85, 75, 95]; 

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-10">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="text-2xl font-bold text-neutral-900">Dashboard Overview</h2>
          <p className="text-neutral-500 text-sm mt-1">Pantau performa bisnis secara realtime.</p>
        </motion.div>
        
        <div className="flex items-center gap-3">
          <Link href="/admin/projects/add">
            <button className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-neutral-800 transition-all shadow-lg shadow-black/20 active:scale-95">
              <Plus size={18} /> New Project
            </button>
          </Link>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Revenue" value="Rp 128.5M" change="+12.5%" trend="up" icon={TrendingUp} dark={true} delay={0.1} />
        <StatCard label="Total Projects" value={projects.length} change="Realtime" trend="up" icon={Package} delay={0.2} />
        <StatCard label="Active Clients" value={clientCount} change="Verified" trend="up" icon={Users} delay={0.3} />
        <StatCard label="Database" value="Operational" change="Good" trend="up" icon={Server} delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         <div className="lg:col-span-2 space-y-8">
           
           {/* REVENUE CHART */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
             className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm"
           >
              <div className="flex justify-between items-center mb-6">
                 <div>
                    <h3 className="font-bold text-lg">Revenue Analytics</h3>
                    <p className="text-sm text-neutral-400">Growth performance 2026</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold bg-neutral-100 rounded-lg text-neutral-600 hover:bg-neutral-200">Weekly</button>
                    <button className="px-3 py-1.5 text-xs font-bold bg-black text-white rounded-lg">Monthly</button>
                 </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-2 md:gap-4 px-2">
                 {chartData.map((h, i) => (
                    <div key={i} className="w-full flex flex-col justify-end items-center gap-2 group cursor-pointer relative">
                       <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 1, delay: 0.5 + (i * 0.05), type: "spring" }}
                          className={`w-full rounded-t-md transition-all duration-300 ${i === 11 ? "bg-black" : "bg-neutral-100 group-hover:bg-neutral-800"}`}
                       />
                       <span className="text-[10px] text-neutral-400 font-bold uppercase">
                          {['J','F','M','A','M','J','J','A','S','O','N','D'][i]}
                       </span>
                    </div>
                 ))}
              </div>
           </motion.div>

           {/* ACTIVE PROJECTS */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
             className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm"
           >
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
                 <h3 className="font-bold text-lg">Active Projects</h3>
                 <Link href="/admin/projects" className="text-xs font-bold text-neutral-500 hover:text-black hover:underline">View All</Link>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-neutral-50/50 text-neutral-400 text-[10px] uppercase font-bold tracking-wider">
                       <tr>
                          <th className="px-6 py-4">Project Name</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Deadline</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-sm">
                       {isLoading ? (
                          <tr><td colSpan={3} className="p-8 text-center text-neutral-400">Loading projects...</td></tr>
                       ) : projects.length === 0 ? (
                          <tr><td colSpan={3} className="p-8 text-center text-neutral-400">Belum ada project.</td></tr>
                       ) : (
                          projects.map((item) => (
                            <tr key={item.id} className="hover:bg-neutral-50/80 transition-colors group cursor-pointer">
                               <td className="px-6 py-4">
                                  <div className="font-bold text-neutral-900">{item.name}</div>
                                  <div className="text-xs text-neutral-400">{item.client || "Personal Project"}</div>
                               </td>
                               <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                               <td className="px-6 py-4 text-right text-xs font-bold text-neutral-500">
                                  {formatDate(item.deadline || "")}
                               </td>
                            </tr>
                          ))
                       )}
                    </tbody>
                 </table>
              </div>
           </motion.div>

           {/* ✅ NEW: RECENT CLIENTS TABLE */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
             className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm"
           >
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center">
                 <h3 className="font-bold text-lg">Recent Clients</h3>
                 <Link href="/admin/clients" className="text-xs font-bold text-neutral-500 hover:text-black hover:underline">View All</Link>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-neutral-50/50 text-neutral-400 text-[10px] uppercase font-bold tracking-wider">
                       <tr>
                          <th className="px-6 py-4">Client Name</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Joined</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 text-sm">
                       {isLoading ? (
                          <tr><td colSpan={3} className="p-8 text-center text-neutral-400">Loading clients...</td></tr>
                       ) : recentClients.length === 0 ? (
                          <tr><td colSpan={3} className="p-8 text-center text-neutral-400">Belum ada client.</td></tr>
                       ) : (
                          recentClients.map((client) => (
                            <tr key={client.id} className="hover:bg-neutral-50/80 transition-colors group cursor-pointer">
                               <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-bold text-neutral-600 border border-neutral-200">
                                        {client.name.charAt(0)}
                                     </div>
                                     <div>
                                        <div className="font-bold text-neutral-900">{client.name}</div>
                                        <div className="text-[10px] text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                                           {client.company || "Individual"}
                                        </div>
                                     </div>
                                  </div>
                               </td>
                               <td className="px-6 py-4"><StatusBadge status={client.status} /></td>
                               <td className="px-6 py-4 text-right text-xs font-bold text-neutral-500">
                                  {formatDate(client.created_at)}
                               </td>
                            </tr>
                          ))
                       )}
                    </tbody>
                 </table>
              </div>
           </motion.div>

         </div>

         {/* SIDEBAR KANAN */}
         <div className="space-y-8">
           
           {/* SYSTEM STATUS */}
           <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
              className="bg-neutral-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden"
           >
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-white/10 rounded-lg"><Server size={20}/></div>
                    <div>
                       <h3 className="font-bold text-sm">System Status</h3>
                       <p className="text-xs text-neutral-400">Vexity Core Infrastructure</p>
                    </div>
                 </div>
                 <div className="space-y-4">
                    {[
                       { label: "API Latency", val: "24ms", status: "good" },
                       { label: "Database", val: "Operational", status: "good" },
                       { label: "Storage", val: "45% Used", status: "warn" }
                    ].map((s, i) => (
                       <div key={i} className="flex justify-between items-center text-sm border-b border-white/10 pb-2 last:border-0 last:pb-0">
                          <span className="text-neutral-400">{s.label}</span>
                          <div className="flex items-center gap-2 font-mono font-bold">
                             {s.val}
                             <div className={`w-2 h-2 rounded-full ${s.status === "good" ? "bg-green-500" : "bg-yellow-500"} animate-pulse`} />
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
           </motion.div>

           {/* ACTIVITY LOG */}
           <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}
              className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm flex flex-col h-96"
           >
              <div className="flex items-center justify-between mb-6">
                 <h3 className="font-bold text-lg">Activity Log</h3>
                 <Activity size={16} className="text-neutral-400" />
              </div>
              <div className="flex-1 overflow-y-auto pr-2 space-y-6 custom-scrollbar">
                 {isLoading ? (
                    <p className="text-center text-xs text-neutral-400 mt-10">Loading logs...</p>
                 ) : logs.length === 0 ? (
                    <p className="text-center text-xs text-neutral-400 mt-10">No recent activity</p>
                 ) : (
                    logs.map((log) => (
                       <div key={log.id} className="flex gap-4 group">
                          <div className="flex flex-col items-center">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center border text-[10px] font-bold
                                ${log.action === "Deleted" ? "bg-red-50 text-red-600 border-red-100" : "bg-neutral-100 text-neutral-600 border-neutral-200"}
                             `}>
                                {(log.user_name || "S").charAt(0)}
                             </div>
                             <div className="w-px h-full bg-neutral-100 my-1 group-hover:bg-neutral-300 transition-colors" />
                          </div>
                          <div className="pb-2">
                             <p className="text-sm text-neutral-800 leading-snug">
                                <span className="font-bold">{log.user_name}</span> {log.action} <span className="font-medium underline decoration-neutral-200">{log.target_name}</span>
                             </p>
                             <span className="text-xs text-neutral-400 font-medium flex items-center gap-1 mt-1">
                                <Clock size={10} /> {formatRelativeTime(log.created_at)}
                             </span>
                          </div>
                       </div>
                    ))
                 )}
              </div>
           </motion.div>
         </div>

      </div>
    </div>
  );
}