import { useState } from "react";
import { toast } from "sonner";
import MemberLayout from "../layouts/MemberLayout";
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

function ResetPasswordPage() {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleOpenConfirm = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      setErrorMsg("Please fill in all password fields.");
      return;
    }

    if (form.newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setErrorMsg("New password and confirmation do not match.");
      return;
    }

    setConfirmOpen(true);
  };

  const handleConfirmReset = () => {
    setConfirmOpen(false);
    setForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    toast.success("Password updated", {
      description: "Your password has been changed (mock).",
    });
  };

  return (
    <MemberLayout title="Reset password">
      <form onSubmit={handleOpenConfirm} className="space-y-5 max-w-md">
        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            Current password
          </label>
          <input
            type="password"
            value={form.currentPassword}
            onChange={(e) =>
              setForm({ ...form, currentPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#E5E3DF] text-sm text-[#26231E]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            New password
          </label>
          <input
            type="password"
            value={form.newPassword}
            onChange={(e) =>
              setForm({ ...form, newPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#E5E3DF] text-sm text-[#26231E]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#75716B] mb-1.5">
            Confirm new password
          </label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#E5E3DF] text-sm text-[#26231E]"
          />
        </div>

        {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

        <div className="pt-2">
          <button
            type="submit"
            className="px-7 py-2.5 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black transition cursor-pointer"
          >
            Reset password
          </button>
        </div>
      </form>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm password reset</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to change your password?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReset}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MemberLayout>
  );
}

export default ResetPasswordPage;
