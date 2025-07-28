import { sql, relations } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  integer, 
  decimal, 
  timestamp, 
  boolean, 
  jsonb 
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("customer"), // 'admin' or 'customer'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Solar plants table
export const plants = pgTable("plants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  capacity: decimal("capacity", { precision: 10, scale: 2 }).notNull(), // in kW
  location: text("location").notNull(),
  status: text("status").notNull().default("online"), // 'online', 'offline', 'maintenance'
  efficiency: decimal("efficiency", { precision: 5, scale: 2 }).default("85.0"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User plant access
export const userPlants = pgTable("user_plants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Real-time plant data
export const plantData = pgTable("plant_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  currentPower: decimal("current_power", { precision: 10, scale: 2 }).notNull(), // in kW
  dailyEnergy: decimal("daily_energy", { precision: 10, scale: 2 }).notNull(), // in kWh
  performanceRatio: decimal("performance_ratio", { precision: 5, scale: 2 }).notNull(),
  availability: decimal("availability", { precision: 5, scale: 2 }).notNull(),
  co2Savings: decimal("co2_savings", { precision: 10, scale: 2 }).notNull(), // in tons
  timestamp: timestamp("timestamp").defaultNow(),
});

// Weather data
export const weatherData = pgTable("weather_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  irradiance: decimal("irradiance", { precision: 6, scale: 2 }), // W/m²
  windSpeed: decimal("wind_speed", { precision: 5, scale: 2 }), // km/h
  moduleTemperature: decimal("module_temperature", { precision: 5, scale: 2 }), // °C
  ambientTemperature: decimal("ambient_temperature", { precision: 5, scale: 2 }), // °C
  humidity: decimal("humidity", { precision: 5, scale: 2 }), // %
  pressure: decimal("pressure", { precision: 6, scale: 2 }), // hPa
  uvIndex: decimal("uv_index", { precision: 3, scale: 1 }),
  cloudCover: decimal("cloud_cover", { precision: 3, scale: 0 }), // %
  visibility: decimal("visibility", { precision: 4, scale: 1 }), // km
  timestamp: timestamp("timestamp").defaultNow(),
});

// Alerts
export const alerts = pgTable("alerts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  type: text("type").notNull(), // 'critical', 'high', 'medium', 'info'
  title: text("title").notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("active"), // 'active', 'resolved', 'dismissed'
  metadata: jsonb("metadata"), // Additional data about the alert
  createdAt: timestamp("created_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

// Historical data for charts
export const historicalData = pgTable("historical_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  date: timestamp("date").notNull(),
  hourlyData: jsonb("hourly_data").notNull(), // Array of hourly power generation values
  dailyEnergy: decimal("daily_energy", { precision: 10, scale: 2 }).notNull(),
  peakPower: decimal("peak_power", { precision: 10, scale: 2 }).notNull(),
  avgEfficiency: decimal("avg_efficiency", { precision: 5, scale: 2 }).notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  userPlants: many(userPlants),
}));

export const plantsRelations = relations(plants, ({ many }) => ({
  userPlants: many(userPlants),
  plantData: many(plantData),
  weatherData: many(weatherData),
  alerts: many(alerts),
  historicalData: many(historicalData),
}));

export const userPlantsRelations = relations(userPlants, ({ one }) => ({
  user: one(users, {
    fields: [userPlants.userId],
    references: [users.id],
  }),
  plant: one(plants, {
    fields: [userPlants.plantId],
    references: [plants.id],
  }),
}));

export const plantDataRelations = relations(plantData, ({ one }) => ({
  plant: one(plants, {
    fields: [plantData.plantId],
    references: [plants.id],
  }),
}));

export const weatherDataRelations = relations(weatherData, ({ one }) => ({
  plant: one(plants, {
    fields: [weatherData.plantId],
    references: [plants.id],
  }),
}));

export const alertsRelations = relations(alerts, ({ one }) => ({
  plant: one(plants, {
    fields: [alerts.plantId],
    references: [plants.id],
  }),
}));

export const historicalDataRelations = relations(historicalData, ({ one }) => ({
  plant: one(plants, {
    fields: [historicalData.plantId],
    references: [plants.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPlantSchema = createInsertSchema(plants).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPlantDataSchema = createInsertSchema(plantData).omit({
  id: true,
  timestamp: true,
});

export const insertWeatherDataSchema = createInsertSchema(weatherData).omit({
  id: true,
  timestamp: true,
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  createdAt: true,
  resolvedAt: true,
});

export const insertHistoricalDataSchema = createInsertSchema(historicalData).omit({
  id: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Plant = typeof plants.$inferSelect;
export type InsertPlant = z.infer<typeof insertPlantSchema>;
export type PlantData = typeof plantData.$inferSelect;
export type InsertPlantData = z.infer<typeof insertPlantDataSchema>;
export type WeatherData = typeof weatherData.$inferSelect;
export type InsertWeatherData = z.infer<typeof insertWeatherDataSchema>;
export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type HistoricalData = typeof historicalData.$inferSelect;
export type InsertHistoricalData = z.infer<typeof insertHistoricalDataSchema>;
