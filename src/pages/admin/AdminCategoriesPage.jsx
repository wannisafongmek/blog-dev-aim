import { useMemo, useState } from "react";
import { Pencil, Trash2, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import AdminLayout from "../../layouts/AdminLayout";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const INITIAL_CATEGORIES = [
  { id: 1, name: "Cat" },
  { id: 2, name: "General" },
  { id: 3, name: "Inspiration" },
];

function AdminCategoriesPage() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(
    () =>
      categories.filter((c) =>
        c.name.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [categories, search]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    if (editingId == null) {
      setCategories((prev) => [...prev, { id: Date.now(), name: trimmed }]);
      toast.success("Category created");
    } else {
      setCategories((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, name: trimmed } : c))
      );
      toast.success("Category updated");
    }

    setName("");
    setEditingId(null);
    setFormOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    toast.success("Category deleted");
    setDeleteTarget(null);
  };

  return (
    <AdminLayout
      title="Category management"
      action={
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setName("");
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create category</span>
        </button>
      }
    >
      <div className="space-y-5 max-w-4xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#75716B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search category..."
            className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#DAD6D1] rounded-xl p-5 flex flex-wrap items-end gap-3"
          >
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs font-medium text-[#75716B] mb-1">
                {editingId == null ? "New category name" : "Edit category name"}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-[#DAD6D1] text-sm"
                required
              />
            </div>
            <button
              type="submit"
              className="h-11 px-5 rounded-full bg-[#26231E] text-white text-sm font-medium cursor-pointer"
            >
              {editingId == null ? "Create" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="h-11 px-4 rounded-full border border-[#DAD6D1] text-sm cursor-pointer"
            >
              Cancel
            </button>
          </form>
        )}

        <div className="bg-white border border-[#DAD6D1] rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DAD6D1] text-sm text-[#75716B]">
                <th className="py-3.5 px-6 font-medium">Category</th>
                <th className="py-3.5 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((cat, idx) => (
                <tr
                  key={cat.id}
                  className={idx % 2 === 1 ? "bg-[#EFEEEB]/60" : ""}
                >
                  <td className="py-4 px-6 text-sm font-medium text-[#43403B]">
                    {cat.name}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(cat.id);
                          setName(cat.name);
                          setFormOpen(true);
                        }}
                        aria-label="Edit category"
                        className="text-[#75716B] hover:text-[#26231E] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(cat)}
                        aria-label="Delete category"
                        className="text-[#75716B] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete category</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &ldquo;{deleteTarget?.name}&rdquo;?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}

export default AdminCategoriesPage;
