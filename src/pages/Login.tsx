import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@mgretail.mg");
  const [password, setPassword] = useState("admin");
  const [showPw, setShowPw] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/apps");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary">
      <div className="bg-card rounded-lg shadow-lg border p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-3">
            MG
          </div>
          <h1 className="text-lg font-semibold">MG – Copilot IA Retail</h1>
          <p className="text-xs text-muted-foreground mt-1">Démo Odoo 19 – Module IA Retail</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label className="odoo-form-label block mb-1">Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2 text-sm bg-card outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="odoo-form-label block mb-1">Mot de passe</label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded px-3 py-2 text-sm bg-card outline-none focus:ring-1 focus:ring-primary pr-9"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button type="submit" className="w-full odoo-btn-primary py-2 mt-2">
            Se connecter
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-[10px] text-muted-foreground">Base de données : mg_retail_demo</p>
        </div>
      </div>
    </div>
  );
}
