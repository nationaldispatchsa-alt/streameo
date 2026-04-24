import { AuthModal } from "@/components/AuthModal";
import { useNavigate } from "@tanstack/react-router";

export default function AuthPage() {
  const navigate = useNavigate();
  return (
    <AuthModal
      open={true}
      onClose={() => navigate({ to: "/" })}
      defaultTab="login"
    />
  );
}
