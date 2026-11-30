DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit valid contact form" ON public.contact_submissions
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 2 AND 100
  AND phone ~ '^[0-9+\-\s]{9,20}$'
  AND char_length(btrim(business_type)) BETWEEN 2 AND 100
  AND char_length(btrim(details)) BETWEEN 5 AND 2000
);