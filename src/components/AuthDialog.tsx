import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialView: "login" | "signup";
}

const AuthDialog = ({ open, onOpenChange, initialView }: AuthDialogProps) => {
  const [view, setView] = useState(initialView);

  useEffect(() => {
    if (open) {
      setView(initialView);
    }
  }, [open, initialView]);

  const switchToSignUp = () => setView("signup");
  const switchToLogin = () => setView("login");

  const handleSuccess = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        onEscapeKeyDown={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-poppins">
            {view === "login" ? "Welcome Back!" : "Create Your Account"}
          </DialogTitle>
          <DialogDescription>
            {view === "login"
              ? "Log in to access your account and continue your journey."
              : "Join FreeBee today to start claiming free products."}
          </DialogDescription>
        </DialogHeader>
        {view === "login" ? (
          <LoginForm onSwitchToSignUp={switchToSignUp} onSuccess={handleSuccess} />
        ) : (
          <SignUpForm onSwitchToLogin={switchToLogin} onSuccess={handleSuccess} />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;