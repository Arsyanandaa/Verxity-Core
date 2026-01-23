"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, X } from "lucide-react"; 
// Pastikan path import ini sesuai (pakai @/ lebih aman)
import { supabase } from "@/lib/supabase"; 

export default function EditProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    client: "",
    type: "Web Application",
    status: "In Progress",
    description: "",
    value: "",
    deadline: ""
  });

  const [techStack, setTechStack] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  // AMBIL DATA LAMA
  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;

        if (data) {
          setFormData({
            name: data.name || "",
            client: data.client || "",
            type: data.type || "Web Application",
            status: data.status || "In Progress",
            description: data.description || "",
            value: data.value || "",
            deadline: data.deadline || ""
          });

          if (data.tech_stack) {
            setTechStack(data.tech_stack.split(', '));
          }
        }
      } catch (error) {
        console.error("Error fetching:", error);
        alert("Gagal ambil data!");
        router.push("/admin/projects");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchProjectData();
  }, [id, router]);

  // HANDLE INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // LOGIC TECH STACK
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

  // UPDATE DATA KE DATABASE
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const { error } = await supabase
        .from('projects')
        .update({
          name: formData.name,
          client: formData.client,
          type: formData.type,
          status: formData.status,
          description: formData.description,
          value: formData.value,
          deadline: formData.deadline || null,
          tech_stack: techStack.join(', ')
        })
        .eq('id', id);

      if (error) throw error;

      router.push("/admin/projects");
      router.refresh();

    } catch (error) {
       const errorMessage = (error as Error).message || "Unknown error occurred";
       alert("Gagal update: " + errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin text-neutral-400" size={40} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      
      {/* HEADER */}
      <div className="flex items-center gap-4 mb-8">
         <Link href="/admin/projects">
            <button className="p-2 hover:bg-neutral-200 rounded-full transition-colors">
               <ArrowLeft size={20} />
            </button>
         </Link>
         <div>
            <h2 className="text-2xl font-bold">Edit Project</h2>
            <p className="text-neutral-500 text-sm">Update detail project ini.</p>
         </div>
      </div>

      <form onSubmit={handleUpdate} className="space-y-8">
         
         {/* SECTION 1: GENERAL INFO */}
         <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
            <h3 className="font-bold text-lg border-b border-neutral-100 pb-4">General Information</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Project Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Client Name</label>
                  <input required name="client" value={formData.client} onChange={handleChange} type="text" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Value (IDR)</label>
                  <input name="value" value={formData.value} onChange={handleChange} type="text" className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Deadline</label>
                  <input name="deadline" type="date" value={formData.deadline} onChange={handleChange} onClick={(e) => (e.target as HTMLInputElement).showPicker()} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none cursor-pointer" />
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Category</label>
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none">
                     <option>Web Application</option>
                     <option>Mobile App (iOS/Android)</option>
                     <option>UI/UX Design</option>
                     <option>IoT System</option>
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-sm font-bold text-neutral-700">Project Status</label>
                  <select name="status" value={formData.status} onChange={handleChange} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none">
                     <option>In Progress</option>
                     <option>Completed</option>
                     <option>Maintenance</option>
                  </select>
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-bold text-neutral-700">Description</label>
               <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" />
            </div>
         </div>

         {/* SECTION 2: TECH STACK (Tanpa Upload Gambar) */}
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
               <input 
                 type="text" 
                 value={tagInput} 
                 onChange={(e) => setTagInput(e.target.value)} 
                 onKeyDown={handleAddTag} 
                 placeholder="Type tech (e.g. Next.js) and press Enter" 
                 className="w-full p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm outline-none" 
               />
               <p className="text-xs text-neutral-400">Press Enter to add tag</p>
            </div>
         </div>

         {/* BUTTONS */}
         <div className="flex justify-end gap-4">
            <Link href="/admin/projects">
               <button type="button" className="px-6 py-3 rounded-xl border border-neutral-200 text-sm font-bold hover:bg-neutral-50">Cancel</button>
            </Link>
            
            <button 
               type="submit" 
               disabled={isSaving}
               className="px-8 py-3 rounded-xl bg-black text-white text-sm font-bold hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
               {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
               {isSaving ? "Updating..." : "Update Project"}
            </button>
         </div>

      </form>
    </div>
  );
}