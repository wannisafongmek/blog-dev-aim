import { useState } from "react";
import { toast } from "sonner";
import AdminLayout from "../../layouts/AdminLayout";

const DEFAULT_AVATAR =
  "https://api.dicebear.com/9.x/thumbs/svg?seed=AdminUser";

function AdminProfilePage() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    username: "admin_hh",
    email: "admin@example.com",
    avatar: DEFAULT_AVATAR,
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfile((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Admin profile saved");
  };

  return (
    <AdminLayout title="Profile">
      <form
        onSubmit={handleSave}
        className="max-w-lg bg-[#EFEEEB] rounded-2xl p-8 space-y-5"
      >
        <div className="flex items-center gap-5">
          <img
            src={profile.avatar || DEFAULT_AVATAR}
            alt="Admin avatar"
            className="w-20 h-20 rounded-full object-cover bg-white"
          />
          <label className="px-4 py-2 rounded-full bg-white border border-[#DAD6D1] text-sm font-medium cursor-pointer">
            Upload profile picture
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </label>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            Name
          </label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            Username
          </label>
          <input
            type="text"
            value={profile.username}
            onChange={(e) =>
              setProfile({ ...profile, username: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            Email
          </label>
          <input
            type="email"
            value={profile.email}
            disabled
            className="w-full h-11 px-3.5 rounded-lg bg-[#DAD6D1]/50 text-sm text-[#75716B]"
          />
        </div>

        <button
          type="submit"
          className="px-7 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium cursor-pointer"
        >
          Save
        </button>
      </form>
    </AdminLayout>
  );
}

export default AdminProfilePage;
