import { 
  users, 
  plants, 
  userPlants,
  plantData,
  weatherData,
  alerts,
  historicalData,
  workOrders,
  mobileReports,
  energyStorage,
  financialData,
  inverters,
  type User, 
  type InsertUser,
  type Plant,
  type InsertPlant,
  type PlantData,
  type InsertPlantData,
  type WeatherData,
  type InsertWeatherData,
  type Alert,
  type InsertAlert,
  type HistoricalData,
  type InsertHistoricalData,
  type WorkOrder,
  type InsertWorkOrder,
  type MobileReport,
  type InsertMobileReport,
  type EnergyStorage,
  type InsertEnergyStorage,
  type FinancialData,
  type InsertFinancialData,
  type Inverter,
  type InsertInverter
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Plant operations
  getPlants(): Promise<Plant[]>;
  getUserPlants(userId: string): Promise<Plant[]>;
  getPlant(id: string): Promise<Plant | undefined>;
  createPlant(plant: InsertPlant): Promise<Plant>;
  updatePlant(id: string, updates: Partial<InsertPlant>): Promise<Plant>;
  
  // Plant data operations
  getLatestPlantData(plantId: string): Promise<PlantData | undefined>;
  createPlantData(data: InsertPlantData): Promise<PlantData>;
  getPlantDataHistory(plantId: string, hours: number): Promise<PlantData[]>;
  
  // Weather data operations
  getLatestWeatherData(plantId: string): Promise<WeatherData | undefined>;
  createWeatherData(data: InsertWeatherData): Promise<WeatherData>;
  getWeatherDataHistory(plantId: string, hours: number): Promise<WeatherData[]>;
  
  // Alert operations
  getActiveAlerts(): Promise<Alert[]>;
  getPlantAlerts(plantId: string): Promise<Alert[]>;
  getAlerts(): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  resolveAlert(id: string): Promise<Alert>;

  // Customer management operations
  getCustomers(): Promise<User[]>;
  createCustomer(customer: InsertUser & { plantIds: string[] }): Promise<User>;
  updateCustomer(id: string, updates: Partial<InsertUser & { plantIds: string[] }>): Promise<User>;
  updateCustomerStatus(id: string, isActive: boolean): Promise<User>;
  
  // Historical data operations
  getHistoricalData(plantId: string, days: number): Promise<HistoricalData[]>;
  createHistoricalData(data: InsertHistoricalData): Promise<HistoricalData>;
  
  // User plant access
  assignUserToPlant(userId: string, plantId: string): Promise<void>;
  
  // Work order operations
  getWorkOrders(): Promise<WorkOrder[]>;
  getPlantWorkOrders(plantId: string): Promise<WorkOrder[]>;
  createWorkOrder(workOrder: InsertWorkOrder): Promise<WorkOrder>;
  updateWorkOrder(id: string, updates: Partial<InsertWorkOrder>): Promise<WorkOrder>;
  
  // Mobile report operations
  getMobileReports(): Promise<MobileReport[]>;
  createMobileReport(report: InsertMobileReport): Promise<MobileReport>;
  
  // Energy storage operations
  getEnergyStorage(): Promise<EnergyStorage[]>;
  getPlantEnergyStorage(plantId: string): Promise<EnergyStorage[]>;
  createEnergyStorage(storage: InsertEnergyStorage): Promise<EnergyStorage>;
  updateEnergyStorage(id: string, updates: Partial<InsertEnergyStorage>): Promise<EnergyStorage>;
  
  // Financial data operations
  getFinancialData(plantId: string, year?: number): Promise<FinancialData[]>;
  createFinancialData(data: InsertFinancialData): Promise<FinancialData>;
  
  // Inverter operations
  getInverters(): Promise<Inverter[]>;
  getPlantInverters(plantId: string): Promise<Inverter[]>;
  createInverter(inverter: InsertInverter): Promise<Inverter>;
  updateInverter(id: string, updates: Partial<InsertInverter>): Promise<Inverter>;

  // Design project operations
  getDesignProjects(): Promise<any[]>;
  getDesignProjectById(id: string): Promise<any>;
  createDesignProject(project: any): Promise<any>;
  updateDesignProject(id: string, updates: any): Promise<any>;
  deleteDesignProject(id: string): Promise<void>;

  // Design template operations
  getDesignTemplates(): Promise<any[]>;
  createDesignTemplate(template: any): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getPlants(): Promise<Plant[]> {
    return await db.select().from(plants);
  }

  async getUserPlants(userId: string): Promise<Plant[]> {
    const result = await db
      .select({
        id: plants.id,
        name: plants.name,
        capacity: plants.capacity,
        location: plants.location,
        status: plants.status,
        efficiency: plants.efficiency,
        imageUrl: plants.imageUrl,
        createdAt: plants.createdAt,
        updatedAt: plants.updatedAt,
      })
      .from(plants)
      .innerJoin(userPlants, eq(plants.id, userPlants.plantId))
      .where(eq(userPlants.userId, userId));
    
    return result;
  }

  async getPlant(id: string): Promise<Plant | undefined> {
    const [plant] = await db.select().from(plants).where(eq(plants.id, id));
    return plant;
  }

  async createPlant(insertPlant: InsertPlant): Promise<Plant> {
    const [plant] = await db.insert(plants).values(insertPlant).returning();
    return plant;
  }

  async updatePlant(id: string, updates: Partial<InsertPlant>): Promise<Plant> {
    const [plant] = await db
      .update(plants)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(plants.id, id))
      .returning();
    return plant;
  }

  async getLatestPlantData(plantId: string): Promise<PlantData | undefined> {
    const [data] = await db
      .select()
      .from(plantData)
      .where(eq(plantData.plantId, plantId))
      .orderBy(desc(plantData.timestamp))
      .limit(1);
    return data;
  }

  async createPlantData(data: InsertPlantData): Promise<PlantData> {
    const [plantDataResult] = await db.insert(plantData).values(data).returning();
    return plantDataResult;
  }

  async getPlantDataHistory(plantId: string, hours: number): Promise<PlantData[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    return await db
      .select()
      .from(plantData)
      .where(and(
        eq(plantData.plantId, plantId),
        gte(plantData.timestamp, since)
      ))
      .orderBy(plantData.timestamp);
  }

  async getLatestWeatherData(plantId: string): Promise<WeatherData | undefined> {
    const [data] = await db
      .select()
      .from(weatherData)
      .where(eq(weatherData.plantId, plantId))
      .orderBy(desc(weatherData.timestamp))
      .limit(1);
    return data;
  }

  async createWeatherData(data: InsertWeatherData): Promise<WeatherData> {
    const [weatherDataResult] = await db.insert(weatherData).values(data).returning();
    return weatherDataResult;
  }

  async getWeatherDataHistory(plantId: string, hours: number): Promise<WeatherData[]> {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000);
    return await db
      .select()
      .from(weatherData)
      .where(and(
        eq(weatherData.plantId, plantId),
        gte(weatherData.timestamp, since)
      ))
      .orderBy(weatherData.timestamp);
  }

  async getActiveAlerts(): Promise<Alert[]> {
    return await db
      .select()
      .from(alerts)
      .where(eq(alerts.status, "active"))
      .orderBy(desc(alerts.createdAt));
  }

  async getPlantAlerts(plantId: string): Promise<Alert[]> {
    return await db
      .select()
      .from(alerts)
      .where(eq(alerts.plantId, plantId))
      .orderBy(desc(alerts.createdAt));
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const [alertResult] = await db.insert(alerts).values(alert).returning();
    return alertResult;
  }

  async resolveAlert(id: string): Promise<Alert> {
    const [alert] = await db
      .update(alerts)
      .set({ status: "resolved", resolvedAt: new Date() })
      .where(eq(alerts.id, id))
      .returning();
    return alert;
  }

  async getHistoricalData(plantId: string, days: number): Promise<HistoricalData[]> {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return await db
      .select()
      .from(historicalData)
      .where(and(
        eq(historicalData.plantId, plantId),
        gte(historicalData.date, since)
      ))
      .orderBy(historicalData.date);
  }

  async createHistoricalData(data: InsertHistoricalData): Promise<HistoricalData> {
    const [histData] = await db.insert(historicalData).values(data).returning();
    return histData;
  }

  async assignUserToPlant(userId: string, plantId: string): Promise<void> {
    await db.insert(userPlants).values({ userId, plantId });
  }

  async getAlerts(): Promise<Alert[]> {
    return await db.select().from(alerts).orderBy(desc(alerts.createdAt));
  }

  // Customer management methods
  async getCustomers(): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(eq(users.role, 'customer'))
      .orderBy(desc(users.createdAt));
  }

  async createCustomer(customer: InsertUser & { plantIds: string[] }): Promise<User> {
    const { plantIds, ...customerData } = customer;
    
    // Create user with customer role
    const [newUser] = await db
      .insert(users)
      .values({
        ...customerData,
        role: 'customer',
        assignedPlants: plantIds,
      })
      .returning();

    // Assign plants to customer
    if (plantIds && plantIds.length > 0) {
      const plantAssignments = plantIds.map(plantId => ({
        userId: newUser.id,
        plantId
      }));
      await db.insert(userPlants).values(plantAssignments);
    }

    return newUser;
  }

  async updateCustomer(id: string, updates: Partial<InsertUser & { plantIds: string[] }>): Promise<User> {
    const { plantIds, ...userUpdates } = updates;
    
    // Update user data
    const [updatedUser] = await db
      .update(users)
      .set({
        ...userUpdates,
        assignedPlants: plantIds,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();

    // Update plant assignments if provided
    if (plantIds !== undefined) {
      // Remove existing assignments
      await db.delete(userPlants).where(eq(userPlants.userId, id));
      
      // Add new assignments
      if (plantIds.length > 0) {
        const plantAssignments = plantIds.map(plantId => ({
          userId: id,
          plantId
        }));
        await db.insert(userPlants).values(plantAssignments);
      }
    }

    return updatedUser;
  }

  async updateCustomerStatus(id: string, isActive: boolean): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        isActive,
        updatedAt: new Date()
      })
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  // Work order operations
  async getWorkOrders(): Promise<WorkOrder[]> {
    return await db.select().from(workOrders).orderBy(desc(workOrders.createdAt));
  }

  async getPlantWorkOrders(plantId: string): Promise<WorkOrder[]> {
    return await db
      .select()
      .from(workOrders)
      .where(eq(workOrders.plantId, plantId))
      .orderBy(desc(workOrders.createdAt));
  }

  async createWorkOrder(workOrder: InsertWorkOrder): Promise<WorkOrder> {
    const [newWorkOrder] = await db.insert(workOrders).values(workOrder).returning();
    return newWorkOrder;
  }

  async updateWorkOrder(id: string, updates: Partial<InsertWorkOrder>): Promise<WorkOrder> {
    const [updatedWorkOrder] = await db
      .update(workOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(workOrders.id, id))
      .returning();
    return updatedWorkOrder;
  }

  // Mobile report operations
  async getMobileReports(): Promise<MobileReport[]> {
    return await db.select().from(mobileReports).orderBy(desc(mobileReports.createdAt));
  }

  async createMobileReport(report: InsertMobileReport): Promise<MobileReport> {
    const [newReport] = await db.insert(mobileReports).values(report).returning();
    return newReport;
  }

  // Energy storage operations
  async getEnergyStorage(): Promise<EnergyStorage[]> {
    return await db.select().from(energyStorage).orderBy(desc(energyStorage.createdAt));
  }

  async getPlantEnergyStorage(plantId: string): Promise<EnergyStorage[]> {
    return await db
      .select()
      .from(energyStorage)
      .where(eq(energyStorage.plantId, plantId))
      .orderBy(desc(energyStorage.createdAt));
  }

  async createEnergyStorage(storage: InsertEnergyStorage): Promise<EnergyStorage> {
    const [newStorage] = await db.insert(energyStorage).values(storage).returning();
    return newStorage;
  }

  async updateEnergyStorage(id: string, updates: Partial<InsertEnergyStorage>): Promise<EnergyStorage> {
    const [updatedStorage] = await db
      .update(energyStorage)
      .set({ ...updates, lastUpdate: new Date() })
      .where(eq(energyStorage.id, id))
      .returning();
    return updatedStorage;
  }

  // Financial data operations
  async getFinancialData(plantId: string, year?: number): Promise<FinancialData[]> {
    if (year) {
      return await db
        .select()
        .from(financialData)
        .where(and(eq(financialData.plantId, plantId), eq(financialData.year, year)))
        .orderBy(financialData.month);
    }
    
    return await db
      .select()
      .from(financialData)
      .where(eq(financialData.plantId, plantId))
      .orderBy(desc(financialData.year), financialData.month);
  }

  async createFinancialData(data: InsertFinancialData): Promise<FinancialData> {
    const [newFinancialData] = await db.insert(financialData).values(data).returning();
    return newFinancialData;
  }

  // Inverter operations
  async getInverters(): Promise<Inverter[]> {
    return await db.select().from(inverters).orderBy(desc(inverters.createdAt));
  }

  async getPlantInverters(plantId: string): Promise<Inverter[]> {
    return await db
      .select()
      .from(inverters)
      .where(eq(inverters.plantId, plantId))
      .orderBy(desc(inverters.createdAt));
  }

  async createInverter(inverter: InsertInverter): Promise<Inverter> {
    const [newInverter] = await db.insert(inverters).values(inverter).returning();
    return newInverter;
  }

  async updateInverter(id: string, updates: Partial<InsertInverter>): Promise<Inverter> {
    const [updatedInverter] = await db
      .update(inverters)
      .set({ ...updates, lastUpdate: new Date() })
      .where(eq(inverters.id, id))
      .returning();
    return updatedInverter;
  }

  // Design project operations
  async getDesignProjects(): Promise<any[]> {
    // For now return empty array until we fix the import
    return [];
  }

  async getDesignProjectById(id: string): Promise<any> {
    // For now return undefined until we fix the import
    return undefined;
  }

  async createDesignProject(project: any): Promise<any> {
    // For now return empty project until we fix the import
    return { id: 'temp-id', ...project };
  }

  async updateDesignProject(id: string, updates: any): Promise<any> {
    // For now return undefined until we fix the import
    return undefined;
  }

  async deleteDesignProject(id: string): Promise<void> {
    // For now do nothing until we fix the import
    return;
  }

  // Design template operations
  async getDesignTemplates(): Promise<any[]> {
    // For now return empty array until we fix the import
    return [];
  }

  async createDesignTemplate(template: any): Promise<any> {
    // For now return empty template until we fix the import
    return { id: 'temp-id', ...template };
  }
}

export const storage = new DatabaseStorage();
