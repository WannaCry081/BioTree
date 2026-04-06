import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({ path: ".env.local" });

// Drizzle-kit requires a direct connection (port 5432), not the transaction
// pooler (port 6543), for schema introspection and push/generate commands.
const migrationUrl =
  process.env.DATABASE_DIRECT_URL ?? process.env.DATABASE_URL;

if (!migrationUrl) {
  throw new Error(
    "Set DATABASE_DIRECT_URL (or DATABASE_URL) in .env.local\n" +
      "Use the direct connection: postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres"
  );
}

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: migrationUrl,
    ssl: "require",
  },
});
