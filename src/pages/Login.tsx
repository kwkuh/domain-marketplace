import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthError } from "@supabase/supabase-js";

const Login = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  // Check if user is already logged in and handle auth errors
  supabase.auth.onAuthStateChange(async (event, session) => {
    if (event === "SIGNED_IN" && session) {
      navigate("/dashboard");
    }
    
    // Check for auth errors during state changes
    const { error: authError } = await supabase.auth.getSession();
    if (authError) {
      if (authError.message.includes("Email not confirmed")) {
        setError("Mohon konfirmasi email Anda terlebih dahulu sebelum masuk.");
      } else {
        setError(authError.message);
      }
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container max-w-md mx-auto p-4 animate-fade-up">
        <div className="bg-white/80 backdrop-blur-md rounded-lg border p-6 shadow-sm">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-primary mb-2">Masuk ke Akun</h1>
            <p className="text-muted-foreground">
              Masuk untuk mengelola toko online Anda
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
                sign_in: {
                  email_label: "Alamat Email",
                  password_label: "Kata Sandi",
                  button_label: "Masuk",
                  loading_button_label: "Sedang masuk...",
                  social_provider_text: "Masuk dengan {{provider}}",
                  link_text: "Sudah punya akun? Masuk",
                },
              },
            }}
            view="sign_in"
            theme="light"
            providers={[]}
          />

          <p className="text-center text-sm text-muted-foreground mt-6">
            Belum punya akun?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-primary hover:underline font-medium"
            >
              Daftar
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;