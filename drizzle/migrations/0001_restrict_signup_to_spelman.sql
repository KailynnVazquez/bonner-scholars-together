CREATE OR REPLACE FUNCTION public.enforce_spelman_email()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public' AS $$
BEGIN
  IF NEW.email IS NULL OR lower(trim(NEW.email)) NOT LIKE '%@spelman.edu' THEN
    RAISE EXCEPTION 'Only @spelman.edu email addresses can create a BonnerConnect account.';
  END IF;
  RETURN NEW;
END; $$;

DROP TRIGGER IF EXISTS enforce_spelman_email ON auth.users;
CREATE TRIGGER enforce_spelman_email
BEFORE INSERT OR UPDATE OF email ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.enforce_spelman_email();