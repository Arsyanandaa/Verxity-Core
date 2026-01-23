"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, Users, MoreHorizontal, Mail, Phone, Building2, 
  MapPin, Loader2, UserPlus, Filter, X 
} from "lucide-react"; // ✅ Users sudah ditambahkan
import { supabase } from "@/lib/supabase";

// ✅ Definisi Tipe Data biar gak 'any'
type Client = {
  id: string;
  name: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  status: string;
  created_at: string;
};

export default function ClientsPage() {
  // Pakai tipe data Client[]
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [newClient, setNewClient] = useState({
    name: "", company: "", email: "", phone: "", address: "", status: "Active"
  });
  const [isSaving, setIsSaving] = useState(false);

  const fetchClients = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setClients((data as Client[]) || []);
    } catch (error) {
      console.error("Error fetching clients:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('clients')
        .insert([newClient]);

      if (error) throw error;
      
      setIsModalOpen(false);
      setNewClient({ name: "", company: "", email: "", phone: "", address: "", status: "Active" }); 
      fetchClients(); 
      alert("Client berhasil ditambahkan!");
    } catch (error: any) {
      alert("Gagal: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.company && c.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
           <h2 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
              <Users size={24} className="text-neutral-400"/> Client Relationship
           </h2>
           <p className="text-neutral-500 text-sm mt-1">Manage your clients database and contacts.</p>
        </motion.div>
        
        <div className="flex gap-2">
           <button 
             onClick={() => setIsModalOpen(true)}
             className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-xl text-sm font-bold hover:bg-neutral-800 transition-all shadow-lg shadow-black/20 active:scale-95"
           >
              <UserPlus size={18} /> Add New Client
           </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:w-96">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input 
               type="text" 
               placeholder="Search client..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-10 pr-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-black/5 transition-all"
            />
         </div>
         <div className="flex items-center gap-2 text-xs font-bold text-neutral-500">
            <Filter size={14} />
            <span>Total {clients.length} Clients</span>
         </div>
      </div>

      {isLoading ? (
         <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
            <Loader2 className="animate-spin mb-2" size={30} />
            <p className="text-sm">Loading clients...</p>
         </div>
      ) : filteredClients.length === 0 ? (
         <div className="flex flex-col items-center justify-center h-64 text-neutral-400">
            <Users size={40} className="mb-3 opacity-30" />
            <p className="text-sm font-medium">No clients found.</p>
         </div>
      ) : (
         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((client) => (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 key={client.id} 
                 className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md transition-all group"
               >
                  <div className="flex justify-between items-start mb-4">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-bold text-neutral-700 border border-neutral-200">
                           {client.name.charAt(0)}
                        </div>
                        <div>
                           <h3 className="font-bold text-neutral-900">{client.name}</h3>
                           <p className="text-xs text-neutral-500 flex items-center gap-1">
                             <Building2 size={10} /> {client.company || "Individual"}
                           </p>
                        </div>
                     </div>
                     <button className="text-neutral-400 hover:text-black transition-colors">
                        <MoreHorizontal size={18} />
                     </button>
                  </div>
                  
                  <div className="space-y-3 pt-4 border-t border-neutral-50">
                     <div className="flex items-center gap-3 text-sm text-neutral-600">
                        <Mail size={14} className="text-neutral-400" />
                        <span className="truncate">{client.email || "-"}</span>
                     </div>
                     <div className="flex items-center gap-3 text-sm text-neutral-600">
                        <Phone size={14} className="text-neutral-400" />
                        <span>{client.phone || "-"}</span>
                     </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                     <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
                        ${client.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-neutral-100 text-neutral-500 border border-neutral-200'}
                     `}>
                        {client.status}
                     </span>
                  </div>
               </motion.div>
            ))}
         </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-popup">
              <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
                 <h3 className="font-bold text-lg">Add New Client</h3>
                 <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-neutral-200 rounded-full transition-colors text-neutral-500">
                    <X size={20} />
                 </button>
              </div>
              
              <form onSubmit={handleAddClient} className="p-6 space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">Full Name *</label>
                       <input required type="text" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-colors" placeholder="e.g. John Doe" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">Company</label>
                       <input type="text" value={newClient.company} onChange={e => setNewClient({...newClient, company: e.target.value})} className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-colors" placeholder="e.g. Acme Corp" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">Email</label>
                       <input type="email" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-colors" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-neutral-500 uppercase">Phone</label>
                       <input type="text" value={newClient.phone} onChange={e => setNewClient({...newClient, phone: e.target.value})} className="w-full p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-sm outline-none focus:border-black transition-colors" />
                    </div>
                 </div>
                 <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg border border-neutral-200 text-sm font-bold text-neutral-600 hover:bg-neutral-50">Cancel</button>
                    <button type="submit" disabled={isSaving} className="px-6 py-2 rounded-lg bg-black text-white text-sm font-bold hover:bg-neutral-800 flex items-center gap-2">
                       {isSaving && <Loader2 size={14} className="animate-spin" />} Save Client
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}