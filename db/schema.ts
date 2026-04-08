import { pgTable, text, integer, timestamp, uuid } from "drizzle-orm/pg-core";

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  username: text("username").notNull().unique(),
  name: text("name").notNull(),
  bio: text("bio").notNull().default(""),
  avatar_url: text("avatar_url").notNull().default(""),
  background_url: text("background_url"),
});

export const links = pgTable("links", {
  id: uuid("id").primaryKey().defaultRandom(),
  user_id: uuid("user_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  url: text("url").notNull(),
  image_url: text("image_url"),
  category: text("category"),
  icon: text("icon"),
  order_index: integer("order_index").notNull().default(0),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export type ProfileRow = typeof profiles.$inferSelect;
export type LinkRow = typeof links.$inferSelect;
