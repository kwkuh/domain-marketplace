-- Update the user_roles policy to allow registration only for @jual.in emails
CREATE OR REPLACE FUNCTION auth.email_matches_domain() 
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.email LIKE '%@jual.in' THEN
    RETURN NEW;
  ELSE
    RAISE EXCEPTION 'Email not allowed';
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a trigger to check email domain before insert
DROP TRIGGER IF EXISTS check_email_domain ON auth.users;
CREATE TRIGGER check_email_domain
  BEFORE INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION auth.email_matches_domain();

-- Ensure new registrations get the admin role automatically
CREATE OR REPLACE FUNCTION public.handle_new_admin_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'admin')
  ON CONFLICT (user_id) DO UPDATE SET role = 'admin';
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new admin users
DROP TRIGGER IF EXISTS on_admin_user_created ON auth.users;
CREATE TRIGGER on_admin_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  WHEN (NEW.email LIKE '%@jual.in')
  EXECUTE FUNCTION public.handle_new_admin_user();