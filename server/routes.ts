import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import {
  insertFieldSchema,
  insertWeatherSchema,
  insertCropSchema,
  insertTransactionSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);

  // Fields routes
  app.get("/api/fields", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const fields = await storage.getFields(req.user.id);
    res.json(fields);
  });

  app.post("/api/fields", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const parsed = insertFieldSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const field = await storage.createField(req.user.id, parsed.data);
    res.status(201).json(field);
  });

  // Weather routes
  app.get("/api/fields/:fieldId/weather", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const weather = await storage.getWeatherForField(Number(req.params.fieldId));
    res.json(weather);
  });

  app.post("/api/weather", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const parsed = insertWeatherSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const weather = await storage.createWeather(parsed.data);
    res.status(201).json(weather);
  });

  // Crops routes
  app.get("/api/fields/:fieldId/crops", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const crops = await storage.getCropsForField(Number(req.params.fieldId));
    res.json(crops);
  });

  app.post("/api/crops", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const parsed = insertCropSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const crop = await storage.createCrop(parsed.data);
    res.status(201).json(crop);
  });

  // Transactions routes
  app.get("/api/transactions", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const transactions = await storage.getTransactions(req.user.id);
    res.json(transactions);
  });

  app.post("/api/transactions", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const parsed = insertTransactionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(parsed.error);
    const transaction = await storage.createTransaction(
      req.user.id,
      parsed.data,
    );
    res.status(201).json(transaction);
  });

  const httpServer = createServer(app);
  return httpServer;
}
