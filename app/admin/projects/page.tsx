"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, Search, MoreHorizontal, Globe, Smartphone, 
  Palette, Cpu, Loader2, Trash2, Edit3, AlertTriangle, X 
} from "lucide-react";
import { supabase } from "@/lib/supabase"; 

// TIPE DATA
type Project = {
  id: string;
  name: string;
  client: string | null;
  type: string;
  status: string;
  created_at: string;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // STATE UNTUK MODAL HAPUS
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<{id: string, name: string} | null>(null);

  // 1. FETCH DATA
  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects((data as Project[]) || []);
    } catch (error) {
      console.error("Error fetching projects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 2. LOGIC BUKA MODAL (Gak langsung hapus)
  const handleDeleteClick = (id: string, name: string) => {
    setProjectToDelete({ id, name });
    setIsDeleteModalOpen(true);
  };

  // 3. EKSEKUSI HAPUS (Pas tombol "Ya" diklik)
  const confirmDelete = async () => {
    if (!projectToDelete) return;

    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', projectToDelete.id);

      if (error) throw error;

      // Update UI
      setProjects(projects.filter(p => p.id !== projectToDelete.id));
      setIsDeleteModalOpen(false); // Tutup modal
      setProjectToDelete(null); // Reset target
    } catch (error) {
       console.error("Gagal hapus:", error);
       alert("Gagal menghapus data.");
    }
  };

  // HELPER UI
  const getIcon = (type: string) => {
    if (!type) return <Cpu size={14} />;
    if (type.includes("Web")) return <Globe size={14} />;
    if (type.includes("Mobile")) return <Smartphone size={14} />;
    if (type.includes("UI/UX")) return <Palette size={14} />;
    return <Cpu size={14} />;
  };

  const getStatusBadge = (status: string) => {
    if (status === "Completed") return <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100">Completed</span>;
    if (status === "In Progress") return <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">In Progress</span>;
    return <span className="px-3 py-1 bg-neutral-100 text-neutral-600 rounded-full text-xs font-bold border border-neutral-200">{status}</span>;
  };

  return (
    <div className="max-w-7xl mx-auto relative">
       
      {/* --- BAGIAN MODAL DELETE (POPUP) --- */}
       {isDeleteModalOpen && (
         // 1. Tambah 'animate-[fadeIn_0.2s_ease-out]' di background hitam biar halus
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-all animate-[fadeIn_0.2s_ease-out]">
            
            {/* 2. Tambah class 'animate-popup' disini bro! */}
            <div className="animate-popup bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all">
               
               <div className="p-6 text-center">
                  <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                     <AlertTriangle size={32} />
                  </div>
                  
                  {/* Text sesuai request lo: Folder */}
                  <h3 className="text-xl font-bold text-neutral-900 mb-2">Hapus Folder Ini?</h3>
                  <p className="text-neutral-500 text-sm mb-6">
                     Kamu yakin mau menghapus folder <span className="font-bold text-neutral-800">"{projectToDelete?.name}"</span>? 
                     <br/>Tindakan ini tidak bisa dibatalkan loh.
                  </p>
                  
                  <div className="flex gap-3 justify-center">
                     <button 
                        onClick={() => setIsDeleteModalOpen(false)}
                        className="px-5 py-2.5 rounded-xl border border-neutral-200 text-neutral-600 font-bold text-sm hover:bg-neutral-50 transition-colors"
                     >
                        Tidak
                     </button>
                     <button 
                        onClick={confirmDelete}
                        className="px-5 py-2.5 rounded-xl bg-black text-white font-bold text-sm hover:bg-neutral-800 shadow-lg shadow-black/20 transition-colors"
                     >
                        Ya, Hapus
                     </button>
                  </div>
               </div>
            </div>
         </div>
       )}

       {/* HEADER */}
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
             <h2 className="text-2xl font-bold tracking-tight">All Projects</h2>
             <p className="text-neutral-500 text-sm">Manage your portfolio and client works.</p>
          </div>
          <Link href="/admin/projects/add">
             <button className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-neutral-800 transition-colors shadow-lg shadow-black/20">
                <Plus size={18} /> New Project
             </button>
          </Link>
       </div>

       {/* TABLE */}
       <div className="bg-white border border-neutral-200 rounded-3xl overflow-hidden shadow-sm min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
               <Loader2 className="animate-spin mb-2" size={30} />
               <p className="text-sm italic">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-80 text-neutral-400">
               <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-4">
                  <Search size={24} className="opacity-30"/>
               </div>
               <p className="font-bold text-neutral-600">Belum ada project</p>
               <Link href="/admin/projects/add">
                  <button className="text-black text-xs font-bold underline mt-2">Tambah Sekarang</button>
               </Link>
            </div>
          ) : (
            <>
              <table className="w-full text-left">
                 <thead className="bg-neutral-50 border-b border-neutral-100 text-xs font-bold text-neutral-500 uppercase">
                    <tr>
                       <th className="px-6 py-4">Project Name</th>
                       <th className="px-6 py-4">Type</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-neutral-100 text-sm">
                    {projects.map((item) => (
                       <tr key={item.id} className="hover:bg-neutral-50/50 transition-colors group">
                          <td className="px-6 py-4">
                             <div className="font-bold text-neutral-800">{item.name}</div>
                             <div className="text-[10px] text-neutral-400 uppercase tracking-widest mt-0.5 font-medium">
                                {item.client || "Personal Project"}
                             </div>
                          </td>
                          <td className="px-6 py-4">
                             <div className="flex items-center gap-2 text-neutral-600 font-medium">
                                {getIcon(item.type)} {item.type}
                             </div>
                          </td>
                          <td className="px-6 py-4">
                             {getStatusBadge(item.status)}
                          </td>
                          <td className="px-6 py-4 text-right">
                             <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Link href={`/admin/projects/edit/${item.id}`}>
                                   <button className="p-2 hover:bg-neutral-200 rounded-lg text-neutral-500 hover:text-black transition-colors">
                                      <Edit3 size={16} />
                                   </button>
                                </Link>
                                <button 
                                   onClick={() => handleDeleteClick(item.id, item.name)} 
                                   className="p-2 hover:bg-red-50 rounded-lg text-neutral-500 hover:text-red-600 transition-colors"
                                >
                                   <Trash2 size={16} />
                                </button>
                             </div>
                             <div className="group-hover:hidden text-neutral-300">
                                <MoreHorizontal size={18} className="ml-auto" />
                             </div>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
              <div className="p-6 text-center text-neutral-400 text-[10px] font-bold uppercase tracking-widest border-t border-neutral-50">
                 Total {projects.length} Projects
              </div>
            </>
          )}
       </div>
    </div>
  );
}