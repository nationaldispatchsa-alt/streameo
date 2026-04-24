import { u as useNavigate, j as jsxRuntimeExports } from "./index-CIVTmZy0.js";
import { A as AuthModal } from "./AuthModal-Kwa2D3b0.js";
import "./use-auth-kTfTJKf_.js";
import "./input-XxqGs_pl.js";
import "./utils-BpK1aWOu.js";
import "./tabs-LAcg7LSV.js";
import "./x-BOUj0v6V.js";
import "./label-DznSKyBs.js";
function AuthPage() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    AuthModal,
    {
      open: true,
      onClose: () => navigate({ to: "/" }),
      defaultTab: "login"
    }
  );
}
export {
  AuthPage as default
};
