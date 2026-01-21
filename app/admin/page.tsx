"use client";
import { motion } from "framer-motion";
import { 
  Users, 
  Briefcase, 
  Activity, 
  ArrowUpRight, 
  MoreHorizontal,
  CheckCircle2
} from "lucide-react";

export default function AdminDashboard() {
  
  // Data Dummy Statistik
  const stats = [
    { title: "Active Projects", value: "12", change: "+2 this month", icon: Briefcase, color: "bg-black text-white" },
    { title: "Total Clients", value: "48", change: "+12% vs last month", icon: Users, color: "bg-white border border-gray-200 text-black" },
    { title: "System Health", value: "99.9%", change: "All systems operational", icon: Activity, color: "bg-emerald-50 border border-emerald-100 text-emerald-700" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
         <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Arsya! 👋</h2>
            <p className="text-gray-500">Here's what's happening with Verxity Core today.</p>
         </div>
         <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 text-sm font-bold rounded-lg hover:bg-gray-50 transition-colors">
               Download Report
            </button>
            <button className="px-4 py-2 bg-black text-white text-sm font-bold rounded-lg hover:bg-gray-800 transition-colors">
               + New Project
            </button>
         </div>
      </motion.div>

      {/* --- STATS CARDS --- */}
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-6 rounded-2xl shadow-sm ${stat.color} flex flex-col justify-between h-40`}
          >
            <div className="flex justify-between items-start">
               <div className={`p-3 rounded-xl bg-opacity-20 bg-gray-500/20`}>
                 <stat.icon size={24} />
               </div>
               {i === 0 && <span className="px-2 py-1 bg-white/20 rounded text-xs font-bold">Live</span>}
            </div>
            <div>
               <h3 className="text-4xl font-bold mb-1">{stat.value}</h3>
               <p className="text-sm opacity-80">{stat.title}</p>
               <p className="text-xs mt-2 opacity-60 font-medium flex items-center gap-1">
                  <ArrowUpRight size={12} /> {stat.change}
               </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- RECENT ACTIVITY TABLE --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm"
      >
         <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-lg text-gray-900">Recent Projects</h3>
            <button className="text-sm text-gray-500 hover:text-black font-medium">View All</button>
         </div>
         
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead className="bg-gray-50/50 text-gray-500 text-xs uppercase font-bold tracking-wider">
                  <tr>
                     <th className="px-6 py-4">Project Name</th>
                     <th className="px-6 py-4">Client</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4">Date</th>
                     <th className="px-6 py-4 text-right">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {[1, 2, 3, 4].map((row) => (
                     <tr key={row} className="hover:bg-gray-50/80 transition-colors">
                        <td className="px-6 py-4 font-bold text-gray-900">
                           Research System V{row}.0
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                           Univ. Indonesia
                        </td>
                        <td className="px-6 py-4">
                           <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              Active
                           </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                           Jan 21, 2026
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500">
                              <MoreHorizontal size={16} />
                           </button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </motion.div>

    </div>
  );
}