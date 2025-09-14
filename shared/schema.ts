import { pgTable, text, serial, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User schema
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Field schema
export const fields = pgTable("fields", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  size: decimal("size").notNull(),
  soilType: text("soil_type").notNull(),
  coordinates: text("coordinates").notNull(), // JSON string of coordinates
});

// Weather schema
export const weather = pgTable("weather", {
  id: serial("id").primaryKey(),
  fieldId: integer("field_id").notNull(),
  date: timestamp("date").notNull(),
  temperature: decimal("temperature").notNull(),
  rainfall: decimal("rainfall").notNull(),
  humidity: decimal("humidity").notNull(),
});

// Crop schema
export const crops = pgTable("crops", {
  id: serial("id").primaryKey(),
  fieldId: integer("field_id").notNull(),
  name: text("name").notNull(),
  plantingDate: timestamp("planting_date").notNull(),
  harvestDate: timestamp("harvest_date"),
  status: text("status").notNull(), // 'Planted', 'Growing', 'Harvested'
  yield: decimal("yield"),
});

// Transaction schema
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  date: timestamp("date").notNull(),
  amount: decimal("amount").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFieldSchema = createInsertSchema(fields)
  .pick({
    name: true,
    size: true,
    soilType: true,
    coordinates: true,
  })
  .extend({
    size: z.coerce.number().positive(),
    coordinates: z.string().default("[]"),
  });

export const insertWeatherSchema = createInsertSchema(weather)
  .pick({
    fieldId: true,
    date: true,
    temperature: true,
    rainfall: true,
    humidity: true,
  })
  .extend({
    temperature: z.coerce.number(),
    rainfall: z.coerce.number(),
    humidity: z.coerce.number().min(0).max(100),
    fieldId: z.coerce.number(),
  });

export const insertCropSchema = createInsertSchema(crops)
  .pick({
    fieldId: true,
    name: true,
    plantingDate: true,
    status: true,
  })
  .extend({
    fieldId: z.coerce.number(),
    plantingDate: z.coerce.string(),
  });

export const insertTransactionSchema = createInsertSchema(transactions)
  .pick({
    date: true,
    amount: true,
    category: true,
    description: true,
  })
  .extend({
    date: z.coerce.string(),
    amount: z.coerce.number(),
    category: z.string(),
    description: z.string(),
  });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Field = typeof fields.$inferSelect;
export type InsertField = z.infer<typeof insertFieldSchema>;

export type Weather = typeof weather.$inferSelect;
export type InsertWeather = z.infer<typeof insertWeatherSchema>;

export type Crop = typeof crops.$inferSelect;
export type InsertCrop = z.infer<typeof insertCropSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;