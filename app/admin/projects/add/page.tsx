"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; 
import Link from "next/link";
import { ArrowLeft, X, Save, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AddProjectPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "", client: "", type: "Web Application", status: "In Progress", description: "", value: "", deadline: ""   
  });

  const [techStack, setTechStack] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  // ✅ FIX: Ganti 'any' dengan React.ChangeEvent
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput) {
      e.preventDefault(); 
      if (!techStack.includes(tagInput)) {
        setTechStack([...techStack, tagInput]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTechStack(techStack.filter(t => t !== tag));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase
        .from('projects')
        .insert([{
            name: formData.name,
            client: formData.client,
            type: formData.type,
            status: formData.status,
            description: formData.description,
            value: formData.value,
            deadline: formData.deadline || null, 
            tech_stack: techStack.join(', ') 
          }]);

      if (error) throw error;

      router.push("/admin/projects"); 
      router.refresh();

    } catch (error) {
      // ✅ FIX: Hapus ': any', gunakan casting
      console.error("Error:", error);
      alert("Gagal menyimpan: " + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center gap-4 mb-8">
         <Link href="/admin/projects">
            <button className="p-2 hover:bg-neutral-200 rounded-full transition-colors">
               <ArrowLeft size={20} />
            </button>
         </Link>
         <div>
            <h2 className="text-2xl font-bold">Add New Project</h2>
            <p className="text-neutral-500 text-sm">Create a new portfolio entry.</p>
         </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
         <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
            <h3 className="font-bold text-lg border-b border-neutral-100 pb-4">General Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Project Name <span className="text-red-500">*</span></label>
                  <input required name="name" onChange={handleChange} type="text" placeholder="e.g. Vexity Landing Page" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Client Name</label>
                  <input required name="client" onChange={handleChange} type="text" placeholder="e.g. PT Maju Mundur" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Project Value (IDR)</label>
                  <input name="value" onChange={handleChange} type="text" placeholder="e.g. 15000000" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Deadline</label>
                  <input name="deadline" type="date" value={formData.deadline} onChange={handleChange} onClick={(e) => (e.target as HTMLInputElement).showPicker()} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none cursor-pointer" />
               </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Category</label>
                  <select name="type" onChange={handleChange} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none">
                     <option>Web Application</option>
                     <option>Mobile App (iOS/Android)</option>
                     <option>UI/UX Design</option>
                     <option>IoT System</option>
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Project Status</label>
                  <select name="status" onChange={handleChange} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none">
                     <option>In Progress</option>
                     <option>Completed</option>
                     <option>Maintenance</option>
                  </select>
               </div>
            </div>
            <div className="space-y-2">
               <label className="text-sm font-bold text-neutral-700">Description</label>
               <textarea name="description" onChange={handleChange} rows={4} placeholder="Describe the project scope..." className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
            <h3 className="font-bold text-lg border-b border-neutral-100 pb-4">Tech Stack</h3>
            <div className="space-y-2">
               <label className="text-sm font-bold text-neutral-700">Technologies Used</label>
               <div className="flex flex-wrap gap-2 mb-2">
                  {techStack.map(tag => (
                     <span key={tag} className="px-3 py-1 bg-black text-white rounded-lg text-xs font-bold flex items-center gap-2">
                        {tag} <button type="button" onClick={() => removeTag(tag)}><X size={12}/></button>
                     </span>
                  ))}
               </div>
               <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleAddTag} placeholder="Type tech (e.g. Next.js) and press Enter" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               <p className="text-xs text-neutral-400">Press Enter to add tag</p>
            </div>
         </div>
         <div className="flex justify-end gap-4">
            <Link href="/admin/projects">
               <button type="button" className="px-6 py-3 rounded-xl border border-neutral-200 text-sm font-bold hover:bg-neutral-50">Cancel</button>
            </Link>
            <button type="submit" disabled={isLoading} className="px-8 py-3 rounded-xl bg-black text-white text-sm font-bold hover:shadow-lg hover:shadow-black/20 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
               {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
               {isLoading ? "Saving..." : "Save Project"}
            </button>
         </div>
      </form>
    </div>
  );
}