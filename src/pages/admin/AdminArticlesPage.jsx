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

const INITIAL_ARTICLES = [
  {
    id: 1,
    title: "Mindful Mornings in Tokyo",
    category: "Cat",
    status: "Published",
    thumbnail: "",
    content: "Starting the day slowly with tea and notes.",
  },
  {
    id: 2,
    title: "React Router Patterns for Small Teams",
    category: "General",
    status: "Draft",
    thumbnail: "",
    content: "Draft notes on nested layouts and route guards.",
  },
];

const EMPTY_FORM = {
  id: null,
  title: "",
  category: "Cat",
  status: "Draft",
  thumbnail: "",
  content: "",
};

function AdminArticlesPage() {
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [editorOpen, setEditorOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const categories = useMemo(
    () => Array.from(new Set(articles.map((a) => a.category))),
    [articles]
  );

  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const matchSearch = item.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchCategory =
        categoryFilter === "all" || item.category === categoryFilter;
      return matchSearch && matchStatus && matchCategory;
    });
  }, [articles, search, statusFilter, categoryFilter]);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditorOpen(true);
  };

  const openEdit = (article) => {
    setForm(article);
    setEditorOpen(true);
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, thumbnail: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const saveArticle = (nextStatus) => {
    if (!form.title.trim()) {
      toast.error("Please enter an article title.");
      return;
    }

    const payload = { ...form, status: nextStatus };

    if (form.id == null) {
      setArticles((prev) => [
        { ...payload, id: Date.now() },
        ...prev,
      ]);
      toast.success(`Article saved as ${nextStatus}`);
    } else {
      setArticles((prev) =>
        prev.map((item) => (item.id === form.id ? payload : item))
      );
      toast.success("Article updated");
    }

    setEditorOpen(false);
    setForm(EMPTY_FORM);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setArticles((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    toast.success("Article deleted");
    setDeleteTarget(null);
  };

  return (
    <AdminLayout
      title="Article management"
      action={
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create article</span>
        </button>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#75716B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full h-11 pl-10 pr-4 rounded-lg bg-white border border-[#DAD6D1] text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
            >
              <option value="all">All statuses</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
            >
              <option value="all">All categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {editorOpen && (
          <div className="bg-white border border-[#DAD6D1] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {form.id == null ? "Create article" : "Edit article"}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="text-sm text-[#75716B] hover:text-[#26231E] cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#75716B] mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#DAD6D1] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#75716B] mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#DAD6D1] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#75716B] mb-1">
                Thumbnail
              </label>
              <div className="flex items-center gap-4">
                {form.thumbnail && (
                  <img
                    src={form.thumbnail}
                    alt="Thumbnail preview"
                    className="w-20 h-14 rounded-lg object-cover border border-[#DAD6D1]"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleThumbnailChange}
                  className="text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#75716B] mb-1">
                Content
              </label>
              <textarea
                rows={4}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full p-3.5 rounded-lg border border-[#DAD6D1] text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => saveArticle("Draft")}
                className="px-5 py-2.5 rounded-full border border-[#DAD6D1] text-sm font-medium hover:bg-[#F9F8F6] cursor-pointer"
              >
                Save as draft
              </button>
              <button
                type="button"
                onClick={() => saveArticle("Published")}
                className="px-5 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer"
              >
                Save and publish
              </button>
            </div>
          </div>
        )}

        <div className="bg-white border border-[#DAD6D1] rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DAD6D1] text-sm text-[#75716B]">
                <th className="py-3.5 px-6 font-medium">Article title</th>
                <th className="py-3.5 px-6 font-medium">Category</th>
                <th className="py-3.5 px-6 font-medium">Status</th>
                <th className="py-3.5 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.map((item, idx) => (
                <tr
                  key={item.id}
                  className={idx % 2 === 1 ? "bg-[#EFEEEB]/60" : ""}
                >
                  <td className="py-4 px-6 text-sm font-medium text-[#43403B]">
                    {item.title}
                  </td>
                  <td className="py-4 px-6 text-sm text-[#43403B]">
                    {item.category}
                  </td>
                  <td className="py-4 px-6 text-sm">
                    <span
                      className={`inline-flex items-center gap-2 font-medium ${
                        item.status === "Published"
                          ? "text-[#12B379]"
                          : "text-[#75716B]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.status === "Published"
                            ? "bg-[#12B379]"
                            : "bg-[#75716B]"
                        }`}
                      />
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label="Edit article"
                        className="text-[#75716B] hover:text-[#26231E] cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        aria-label="Delete article"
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
            <AlertDialogTitle>Delete article</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &ldquo;{deleteTarget?.title}&rdquo;?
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

export default AdminArticlesPage;
