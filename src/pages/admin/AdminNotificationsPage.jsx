import { useNavigate } from "react-router-dom";
import AdminLayout from "../../layouts/AdminLayout";

const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    message: "New comment submitted on 'Mindful Mornings in Tokyo'",
    time: "10 mins ago",
    target: "/admin/articles",
  },
  {
    id: 2,
    message: "Category 'Inspiration' was requested for review",
    time: "2 hours ago",
    target: "/admin/categories",
  },
];

function AdminNotificationsPage() {
  const navigate = useNavigate();

  return (
    <AdminLayout title="Notification">
      <div className="max-w-3xl space-y-3">
        {MOCK_NOTIFICATIONS.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#DAD6D1] rounded-xl px-6 py-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-medium text-[#26231E]">
                {item.message}
              </p>
              <p className="text-xs text-[#75716B] mt-0.5">{item.time}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(item.target)}
              className="px-4 py-2 rounded-full border border-[#DAD6D1] text-sm font-medium hover:bg-[#F9F8F6] cursor-pointer shrink-0"
            >
              View
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export default AdminNotificationsPage;
