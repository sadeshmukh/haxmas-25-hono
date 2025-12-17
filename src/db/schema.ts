import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const gifts = sqliteTable("gifts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  item: text("item").notNull(),
  notes: text("notes"),
  delivered: integer("delivered").notNull().default(0),
  packedAt: integer("packedat").notNull().default(0),
});
