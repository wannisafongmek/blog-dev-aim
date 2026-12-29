import { useState, useEffect } from "react";
import { toast } from "sonner";
import MemberLayout from "../layouts/MemberLayout";

const STORAGE_KEY = "blog_mock_profile";
const DEFAULT_AVATAR =
  "https://api.dicebear.com/9.x/thumbs/svg?seed=ThomsonMember";

const INITIAL_PROFILE = {
  name: "Moodeng ja",
  username: "moodeng.cute",
  email: "moodeng.cute@gmail.com",
  avatar: DEFAULT_AVATAR,
};

function ProfilePage() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProfile({ ...INITIAL_PROFILE, ...JSON.parse(saved) });
      }
    } catch (error) {
      console.error("Failed to load profile:", error);
    }
  }, []);

  const handleImageChange = (e) => {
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event("profile-updated"));
    toast.success("Profile updated", {
      description: "Your profile changes have been saved.",
    });
  };

  return (
    <MemberLayout title="Profile">
      <form onSubmit={handleSave} className="space-y-5 max-w-md">
        <div className="flex flex-wrap items-center gap-5 pb-2">
          <img
            src={profile.avatar || DEFAULT_AVATAR}
            alt="Profile avatar"
            className="w-24 h-24 rounded-full object-cover bg-white"
          />
          <label className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white border border-[#DAD6D1] text-sm font-medium text-[#26231E] hover:bg-[#F9F8F6] transition cursor-pointer">
            Upload profile picture
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            Name
          </label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#E5E3DF] text-sm text-[#26231E]"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            Username
          </label>
          <input
            type="text"
            value={profile.username}
            onChange={(e) =>
              setProfile({ ...profile, username: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#E5E3DF] text-sm text-[#26231E]"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={profile.email}
            disabled
            className="w-full h-11 px-3.5 rounded-lg bg-[#E5E3DF]/60 text-sm text-[#9A958E] cursor-not-allowed"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-8 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black transition cursor-pointer"
          >
            Save
          </button>
        </div>
      </form>
    </MemberLayout>
  );
}

export default ProfilePage;
