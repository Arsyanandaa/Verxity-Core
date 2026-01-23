"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, Download, Clock, Activity, FileText, Filter, Loader2 
} from "lucide-react";
import { supabase } from "@/lib/supabase";

// ✅ 1. Definisi Tipe Data Log (Biar gak 'any')
type Log = {
  id: string;
  user_name: string | null;
  action: string;
  target_name: string | null;
  created_at: string;
};

export default function AuditLogsPage() {
  // ✅ 2. Gunakan tipe Log[]
  const [logs, setLogs] = useState<Log[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. FETCH DATA LOGS
  useEffect(() => {
    const fetchLogs = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100); 

        if (error) throw error;
        // ✅ Casting data ke tipe Log[]
        setLogs((data as Log[]) || []);
      } catch (error) {
        console.error("Error fetching logs:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLogs();
  }, []);

  // 2. HELPER FORMAT TANGGAL & WAKTU
  const formatFullDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).format(date);
  };

  // 3. COLOR CODING UNTUK ACTION
  const getActionBadge = (action: string) => {
    let styles = "bg-neutral-100 text-neutral-600 border-neutral-200";
    
    if (action === 'Created') styles = "bg-green-50 text-green-700 border-green-200";
    if (action === 'Updated') styles = "bg-blue-50 text-blue-700 border-blue-200";
    if (action === 'Deleted') styles = "bg-red-50 text-red-700 border-red-200";
    if (action === 'Login') styles = "bg-purple-50 text-purple-700 border-purple-200";

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${styles} uppercase tracking-wider`}>
        {action}
      </span>
    );
  };

  // 4. CLIENT-SIDE FILTERING (Updated logic)
  const filteredLogs = logs.filter(log => 
    (log.target_name && log.target_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (log.user_name && log.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (log.action && log.action.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
           <h2 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
              <Activity size={24} className="text-neutral-400"/> System Audit Logs
           </h2>
           <p className="text-neutral-500 text-sm mt-1">
              Track user activities, system events, and security logs.
           </p>
        </motion.div>
        
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 text-neutral-600 rounded-xl text-xs font-bold hover:bg-neutral-50 transition-colors">
              <Download size={14} /> Export CSV
           </button>
        </div>
      </div>

      {/* --- FILTER BAR --- */}
      <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:w-96">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input 
               type="text" 
               placeholder="Search by user, action, or target..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
         </div>
         <div className="flex items-center gap-2 text-xs font-bold text-neutral-500">
            <Filter size={14} />
            <span>Showing {filteredLogs.length} events</span>
         </div>
      </div>

      {/* --- LOGS TABLE --- */}
      <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm min-h-[400px]">
         {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
               <Loader2 className="animate-spin mb-2" size={30} />
               <p className="text-sm">Loading audit trail...</p>
            </div>
         ) : filteredLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
               <FileText size={30} className="mb-2 opacity-50" />
               <p className="text-sm">No logs found.</p>
            </div>
         ) : (
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-neutral-50 border-b border-neutral-100 text-xs font-bold text-neutral-500 uppercase tracking-widest">
                     <tr>
                        <th className="px-6 py-4">User</th>
                        <th className="px-6 py-4">Event</th>
                        <th className="px-6 py-4">Target Resource</th>
                        <th className="px-6 py-4 text-right">Timestamp</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 text-sm">
                     {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-neutral-50/50 transition-colors group">
                           
                           {/* USER COLUMN */}
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border text-xs font-bold
                                    ${log.action === "Deleted" ? "bg-red-50 text-red-600 border-red-100" : "bg-neutral-100 text-neutral-600 border-neutral-200"}
                                 `}>
                                    {(log.user_name || "S").charAt(0)}
                                 </div>
                                 <div>
                                    <div className="font-bold text-neutral-800">{log.user_name || "System"}</div>
                                    <div className="text-[10px] text-neutral-400 uppercase">Admin</div>
                                 </div>
                              </div>
                           </td>

                           {/* ACTION COLUMN */}
                           <td className="px-6 py-4">
                              {getActionBadge(log.action)}
                           </td>

                           {/* TARGET COLUMN */}
                           <td className="px-6 py-4">
                              <div className="font-medium text-neutral-700">{log.target_name}</div>
                              <div className="text-xs text-neutral-400 font-mono">ID: {log.id.slice(0,8)}...</div>
                           </td>

                           {/* TIMESTAMP COLUMN */}
                           <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2 text-neutral-500 font-mono text-xs">
                                 <Clock size={12} />
                                 {formatFullDate(log.created_at)}
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         )}
         
         {/* FOOTER */}
         <div className="p-4 border-t border-neutral-100 bg-neutral-50/30 text-center">
            <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-widest">
               End of Log History
            </p>
         </div>
      </div>

    </div>
  );
}