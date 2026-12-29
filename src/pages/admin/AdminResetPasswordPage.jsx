import { useState } from "react";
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

function AdminResetPasswordPage() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setErrorMsg("New password and confirmation do not match.");
      return;
    }
    setConfirmOpen(true);
  };

  const handleReset = () => {
    setConfirmOpen(false);
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    toast.success("Admin password reset");
  };

  return (
    <AdminLayout title="Reset password">
      <form
        onSubmit={handleSubmit}
        className="max-w-md bg-[#EFEEEB] rounded-2xl p-8 space-y-4"
      >
        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            Current password
          </label>
          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) =>
              setForm({ ...form, currentPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            New password
          </label>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1">
            Confirm new password
          </label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
          />
        </div>

        {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium cursor-pointer"
        >
          Reset password
        </button>
      </form>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm password reset</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to reset your password?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset}>
              Reset
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  );
}

export default AdminResetPasswordPage;
