import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  // Check if user is already logged in and redirect to dashboard
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_IN" && session) {
      navigate("/dashboard");
    } else if (event === "SIGNED_UP" && session) {
      // Immediately redirect to dashboard after sign up
      navigate("/dashboard");
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container max-w-md mx-auto p-4 animate-fade-up">
        <div className="bg-white/80 backdrop-blur-md rounded-lg border p-6 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-primary mb-2">Daftar Akun Baru</h1>
            <p className="text-muted-foreground">
              Buat akun untuk mulai menggunakan jual.in
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Auth
            supabaseClient={supabase}
            appearance={{
              theme: ThemeSupa,
              variables: {
                default: {
                  colors: {
                    brand: '#5B21B6',
                    brandAccent: '#4C1D95',
                  },
                },
              },
            }}
            localization={{
              variables: {
                sign_up: {
                  email_label: "Alamat Email",
                  password_label: "Kata Sandi",
                  button_label: "Daftar",
                  loading_button_label: "Mendaftar...",
                  social_provider_text: "Daftar dengan {{provider}}",
                  link_text: "Belum punya akun? Daftar",
                },
              },
            }}
            view="sign_up"
            theme="light"
            providers={[]}
          />

          <p className="text-center text-sm text-muted-foreground mt-6">
            Sudah punya akun?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-primary hover:underline font-medium"
            >
              Masuk
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;