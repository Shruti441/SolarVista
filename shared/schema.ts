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
  role: text("role").notNull().default("customer"), // 'super_admin' or 'customer'
  assignedPlants: varchar("assigned_plants").array().default([]), // Plant IDs for customers
  phoneNumber: varchar("phone_number"),
  company: varchar("company"),
  address: text("address"),
  profileImage: text("profile_image"),
  lastLogin: timestamp("last_login"),
  isActive: boolean("is_active").default(true),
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

// Inverters table
export const inverters = pgTable("inverters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  name: text("name").notNull(),
  brand: text("brand").notNull(), // SMA, Fronius, SolarEdge, Huawei, etc.
  model: text("model").notNull(),
  capacity: decimal("capacity", { precision: 10, scale: 2 }).notNull(), // in kW
  serialNumber: text("serial_number").unique(),
  modbusAddress: integer("modbus_address"),
  ipAddress: text("ip_address"),
  status: text("status").notNull().default("online"), // 'online', 'offline', 'fault'
  temperature: decimal("temperature", { precision: 5, scale: 2 }),
  dcVoltage: decimal("dc_voltage", { precision: 8, scale: 2 }),
  dcCurrent: decimal("dc_current", { precision: 8, scale: 2 }),
  acVoltage: decimal("ac_voltage", { precision: 8, scale: 2 }),
  acCurrent: decimal("ac_current", { precision: 8, scale: 2 }),
  frequency: decimal("frequency", { precision: 5, scale: 2 }),
  activePower: decimal("active_power", { precision: 10, scale: 2 }),
  reactivePower: decimal("reactive_power", { precision: 10, scale: 2 }),
  powerFactor: decimal("power_factor", { precision: 5, scale: 3 }),
  efficiency: decimal("efficiency", { precision: 5, scale: 2 }),
  totalEnergy: decimal("total_energy", { precision: 12, scale: 2 }),
  dailyEnergy: decimal("daily_energy", { precision: 10, scale: 2 }),
  lastUpdate: timestamp("last_update").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// System Configuration
export const systemConfig = pgTable("system_config", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  description: text("description"),
  category: text("category").notNull(), // 'monitoring', 'alerts', 'weather', 'modbus'
  dataType: text("data_type").notNull().default("string"), // 'string', 'number', 'boolean', 'json'
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Maintenance Records
export const maintenanceRecords = pgTable("maintenance_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  type: text("type").notNull(), // 'preventive', 'corrective', 'inspection'
  title: text("title").notNull(),
  description: text("description").notNull(),
  technician: text("technician").notNull(),
  status: text("status").notNull().default("scheduled"), // 'scheduled', 'in_progress', 'completed', 'cancelled'
  scheduledDate: timestamp("scheduled_date").notNull(),
  completedDate: timestamp("completed_date"),
  cost: decimal("cost", { precision: 10, scale: 2 }),
  notes: text("notes"),
  attachments: jsonb("attachments"), // Array of file URLs
  createdAt: timestamp("created_at").defaultNow(),
});

// Work Orders table for mobile app
export const workOrders = pgTable("work_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // 'maintenance', 'inspection', 'repair'
  priority: text("priority").notNull(), // 'low', 'medium', 'high', 'urgent'
  status: text("status").notNull().default("pending"), // 'pending', 'assigned', 'in_progress', 'completed', 'cancelled'
  assignedTo: text("assigned_to"),
  dueDate: timestamp("due_date"),
  completedDate: timestamp("completed_date"),
  estimatedDuration: integer("estimated_duration"), // in hours
  location: jsonb("location"), // {lat, lng, address}
  equipment: jsonb("equipment"), // Array of equipment involved
  photos: jsonb("photos"), // Array of photo URLs
  notes: jsonb("notes"), // Array of notes
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Mobile Reports table
export const mobileReports = pgTable("mobile_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  workOrderId: varchar("work_order_id").references(() => workOrders.id),
  description: text("description").notNull(),
  photos: jsonb("photos"), // Array of photo URLs
  location: jsonb("location"), // {lat, lng}
  submittedBy: text("submitted_by").notNull(),
  status: text("status").notNull().default("submitted"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Energy Storage Systems (Batteries)
export const energyStorage = pgTable("energy_storage", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'lithium_ion', 'lead_acid', 'flow_battery'
  capacity: decimal("capacity", { precision: 10, scale: 2 }).notNull(), // in kWh
  maxChargePower: decimal("max_charge_power", { precision: 10, scale: 2 }),
  maxDischargePower: decimal("max_discharge_power", { precision: 10, scale: 2 }),
  soc: decimal("soc", { precision: 5, scale: 2 }), // State of Charge %
  voltage: decimal("voltage", { precision: 8, scale: 2 }),
  current: decimal("current", { precision: 8, scale: 2 }),
  temperature: decimal("temperature", { precision: 5, scale: 2 }),
  cycleCount: integer("cycle_count").default(0),
  health: decimal("health", { precision: 5, scale: 2 }).default("100.0"), // Battery health %
  status: text("status").notNull().default("standby"), // 'charging', 'discharging', 'standby', 'fault'
  lastUpdate: timestamp("last_update").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Financial Data
export const financialData = pgTable("financial_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  plantId: varchar("plant_id").notNull().references(() => plants.id),
  month: integer("month").notNull(),
  year: integer("year").notNull(),
  energyProduced: decimal("energy_produced", { precision: 10, scale: 2 }).notNull(), // kWh
  energyConsumed: decimal("energy_consumed", { precision: 10, scale: 2 }),
  energySold: decimal("energy_sold", { precision: 10, scale: 2 }),
  revenue: decimal("revenue", { precision: 10, scale: 2 }),
  operatingCosts: decimal("operating_costs", { precision: 10, scale: 2 }),
  maintenanceCosts: decimal("maintenance_costs", { precision: 10, scale: 2 }),
  netProfit: decimal("net_profit", { precision: 10, scale: 2 }),
  tariffRate: decimal("tariff_rate", { precision: 8, scale: 4 }), // per kWh
  co2Avoided: decimal("co2_avoided", { precision: 10, scale: 3 }), // in tons
  createdAt: timestamp("created_at").defaultNow(),
});

// Solar Design Projects
export const designProjects = pgTable("design_projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email"),
  clientPhone: text("client_phone"),
  status: text("status").notNull().default("draft"), // 'draft', 'in_review', 'approved', 'completed'
  designStep: integer("design_step").default(1),
  siteData: jsonb("site_data"), // Site analysis data
  systemData: jsonb("system_data"), // System configuration
  performanceData: jsonb("performance_data"), // Performance calculations
  financialData: jsonb("financial_data"), // Cost and ROI data
  proposalData: jsonb("proposal_data"), // Proposal content
  createdBy: varchar("created_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Design Templates
export const designTemplates = pgTable("design_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(), // 'residential', 'commercial', 'industrial'
  templateData: jsonb("template_data").notNull(),
  isPublic: boolean("is_public").default(false),
  createdBy: varchar("created_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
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

export const insertInverterSchema = createInsertSchema(inverters).omit({
  id: true,
  lastUpdate: true,
  createdAt: true,
});

export const insertMaintenanceRecordSchema = createInsertSchema(maintenanceRecords).omit({
  id: true,
  createdAt: true,
});

export const insertEnergyStorageSchema = createInsertSchema(energyStorage).omit({
  id: true,
  lastUpdate: true,
  createdAt: true,
});

export const insertFinancialDataSchema = createInsertSchema(financialData).omit({
  id: true,
  createdAt: true,
});

export const insertDesignProjectSchema = createInsertSchema(designProjects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDesignTemplateSchema = createInsertSchema(designTemplates).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type Plant = typeof plants.$inferSelect;
export type PlantData = typeof plantData.$inferSelect;
export type WeatherData = typeof weatherData.$inferSelect;
export type Alert = typeof alerts.$inferSelect;
export type Inverter = typeof inverters.$inferSelect;
export type MaintenanceRecord = typeof maintenanceRecords.$inferSelect;
export type EnergyStorage = typeof energyStorage.$inferSelect;
export type FinancialData = typeof financialData.$inferSelect;
export type SystemConfig = typeof systemConfig.$inferSelect;
export type WorkOrder = typeof workOrders.$inferSelect;
export type MobileReport = typeof mobileReports.$inferSelect;
export type DesignProject = typeof designProjects.$inferSelect;
export type DesignTemplate = typeof designTemplates.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertPlant = z.infer<typeof insertPlantSchema>;
export type InsertPlantData = z.infer<typeof insertPlantDataSchema>;
export type InsertInverter = z.infer<typeof insertInverterSchema>;
export type InsertMaintenanceRecord = z.infer<typeof insertMaintenanceRecordSchema>;
export type InsertEnergyStorage = z.infer<typeof insertEnergyStorageSchema>;
export type InsertFinancialData = z.infer<typeof insertFinancialDataSchema>;
export type InsertWeatherData = z.infer<typeof insertWeatherDataSchema>;
export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type HistoricalData = typeof historicalData.$inferSelect;
export type InsertHistoricalData = z.infer<typeof insertHistoricalDataSchema>;
export type InsertWorkOrder = z.infer<typeof insertWorkOrderSchema>;
export type InsertMobileReport = z.infer<typeof insertMobileReportSchema>;
export type InsertDesignProject = z.infer<typeof insertDesignProjectSchema>;
export type InsertDesignTemplate = z.infer<typeof insertDesignTemplateSchema>;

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

export const insertWorkOrderSchema = createInsertSchema(workOrders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMobileReportSchema = createInsertSchema(mobileReports).omit({
  id: true,
  createdAt: true,
});


