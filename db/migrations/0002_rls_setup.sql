-- Profiles 
DROP POLICY IF EXISTS "Public read profiles" ON "public"."profiles";
CREATE POLICY "Public read profiles"
ON "public"."profiles"
FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Owner update own profile" ON "public"."profiles";
CREATE POLICY "Owner update own profile"
ON "public"."profiles"
FOR UPDATE
TO authenticated
USING ("id" = auth.uid())
WITH CHECK ("id" = auth.uid());

-- Links
DROP POLICY IF EXISTS "Public read links" ON "public"."links";
CREATE POLICY "Public read links"
ON "public"."links"
FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Owner insert own link" ON "public"."links";
CREATE POLICY "Owner insert own link"
ON "public"."links"
FOR INSERT
TO authenticated
WITH CHECK ("user_id" = auth.uid());

DROP POLICY IF EXISTS "Owner update own link" ON "public"."links";
CREATE POLICY "Owner update own link"
ON "public"."links"
FOR UPDATE
TO authenticated
USING ("user_id" = auth.uid())
WITH CHECK ("user_id" = auth.uid());

DROP POLICY IF EXISTS "Owner delete own link" ON "public"."links";
CREATE POLICY "Owner delete own link"
ON "public"."links"
FOR DELETE
TO authenticated
USING ("user_id" = auth.uid());

-- Storage (avatars)

-- Allow public read
CREATE POLICY "Public read avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

-- Allow authenticated users to upload to their own folder
CREATE POLICY "Owner upload avatars"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow users to delete their own avatars
CREATE POLICY "Owner delete avatars"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'avatars'
  AND (storage.foldername(name))[1] = auth.uid()::text
);
