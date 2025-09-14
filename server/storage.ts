import { IStorage } from "./storage";
import {
  type User,
  type InsertUser,
  type Field,
  type InsertField,
  type Weather,
  type InsertWeather,
  type Crop,
  type InsertCrop,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";
import createMemoryStore from "memorystore";
import session from "express-session";

const MemoryStore = createMemoryStore(session);

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private fields: Map<number, Field>;
  private weather: Map<number, Weather>;
  private crops: Map<number, Crop>;
  private transactions: Map<number, Transaction>;
  private currentIds: { [key: string]: number };
  sessionStore: session.SessionStore;

  constructor() {
    this.users = new Map();
    this.fields = new Map();
    this.weather = new Map();
    this.crops = new Map();
    this.transactions = new Map();
    this.currentIds = {
      users: 1,
      fields: 1,
      weather: 1,
      crops: 1,
      transactions: 1,
    };
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000,
    });
  }

  // User operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = this.currentIds.users++;
    const newUser = { ...user, id };
    this.users.set(id, newUser);
    return newUser;
  }

  // Field operations
  async getFields(userId: number): Promise<Field[]> {
    return Array.from(this.fields.values()).filter(
      (field) => field.userId === userId,
    );
  }

  async createField(userId: number, field: InsertField): Promise<Field> {
    const id = this.currentIds.fields++;
    const newField = { ...field, id, userId };
    this.fields.set(id, newField);
    return newField;
  }

  // Weather operations
  async getWeatherForField(fieldId: number): Promise<Weather[]> {
    return Array.from(this.weather.values()).filter(
      (w) => w.fieldId === fieldId,
    );
  }

  async createWeather(weather: InsertWeather): Promise<Weather> {
    const id = this.currentIds.weather++;
    const newWeather = { ...weather, id };
    this.weather.set(id, newWeather);
    return newWeather;
  }

  // Crop operations
  async getCropsForField(fieldId: number): Promise<Crop[]> {
    return Array.from(this.crops.values()).filter(
      (crop) => crop.fieldId === fieldId,
    );
  }

  async createCrop(crop: InsertCrop): Promise<Crop> {
    const id = this.currentIds.crops++;
    const newCrop = { ...crop, id };
    this.crops.set(id, newCrop);
    return newCrop;
  }

  // Transaction operations
  async getTransactions(userId: number): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      (tx) => tx.userId === userId,
    );
  }

  async createTransaction(
    userId: number,
    transaction: InsertTransaction,
  ): Promise<Transaction> {
    const id = this.currentIds.transactions++;
    const newTransaction = { ...transaction, id, userId };
    this.transactions.set(id, newTransaction);
    return newTransaction;
  }
}

export const storage = new MemStorage();
