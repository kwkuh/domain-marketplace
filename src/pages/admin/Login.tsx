import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { LogIn } from "lucide-react";
import { AuthError } from "@supabase/supabase-js";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  const getErrorMessage = (error: AuthError) => {
    const errorCode = error.message;
    switch (errorCode) {
      case "Invalid login credentials":
        return "Email atau password salah. Silakan coba lagi.";
      case "Email not allowed":
        return "Hanya email dengan domain @jual.in yang diperbolehkan mendaftar.";
      default:
        return `Terjadi kesalahan: ${error.message}`;
    }
  };

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          setError(getErrorMessage(sessionError));
          return;
        }

        if (session) {
          console.log('Checking role for user:', session.user.id);
          
          const { data: userRoles, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .single();

          if (roleError) {
            console.error('Error fetching user role:', roleError);
            setError("Terjadi kesalahan saat memeriksa peran pengguna.");
            return;
          }

          console.log('User role data:', userRoles);

          if (!userRoles) {
            setError("Anda tidak memiliki peran yang ditentukan.");
            await supabase.auth.signOut();
            return;
          }

          if (userRoles.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            setError("Anda tidak memiliki akses admin.");
            await supabase.auth.signOut();
          }
        }
      } catch (err) {
        console.error('Error in checkAdminStatus:', err);
        if (err instanceof AuthError) {
          setError(getErrorMessage(err));
        } else {
          setError("Terjadi kesalahan yang tidak diketahui.");
        }
      }
    };

    // Set up auth state change listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN') {
        checkAdminStatus();
      }
      if (event === 'SIGNED_OUT') {
        setError("");
      }
    });

    // Initial check
    checkAdminStatus();

    // Cleanup subscription
    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  // Custom email validator for @jual.in domain
  const validateEmail = (email: string) => {
    return email.endsWith('@jual.in');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-16">
      <div className="container max-w-md mx-auto p-4 animate-fade-up">
        <div className="bg-white/80 backdrop-blur-md rounded-lg border p-6 shadow-sm">
          <div className="mb-6 text-center">
            <div className="flex justify-center mb-4">
              <LogIn className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">Admin Login</h1>
            <p className="text-muted-foreground">
              Masuk atau daftar ke dashboard admin jual.in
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
            view="sign_in"
            theme="light"
            showLinks={true}
            providers={[]}
            redirectTo={window.location.origin + '/admin/dashboard'}
            localization={{
              variables: {
                sign_in: {
                  email_label: 'Email',
                  password_label: 'Password',
                  button_label: 'Masuk',
                  loading_button_label: 'Masuk...',
                  link_text: 'Sudah punya akun? Masuk',
                },
                sign_up: {
                  email_label: 'Email',
                  password_label: 'Password',
                  button_label: 'Daftar',
                  loading_button_label: 'Daftar...',
                  link_text: 'Belum punya akun? Daftar',
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;