import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "@/integrations/supabase/client";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { LogIn } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const checkAdminStatus = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          setError("Terjadi kesalahan saat memeriksa sesi.");
          return;
        }

        if (session) {
          console.log('Checking role for user:', session.user.id);
          
          const { data: userRole, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .maybeSingle();

          if (roleError) {
            console.error('Error fetching user role:', roleError);
            setError("Terjadi kesalahan saat memeriksa peran pengguna.");
            return;
          }

          console.log('User role data:', userRole);

          if (!userRole) {
            setError("Anda tidak memiliki peran yang ditentukan.");
            await supabase.auth.signOut();
            return;
          }

          if (userRole.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            setError("Anda tidak memiliki akses admin.");
            await supabase.auth.signOut();
          }
        }
      } catch (err) {
        console.error('Error in checkAdminStatus:', err);
        setError("Terjadi kesalahan saat memeriksa status admin.");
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
              Masuk ke dashboard admin jual.in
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
            providers={[]}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;