import express from "express";
import cors from "cors";
import customerRoutes from "./routes/customer.routes.js";
import orderRoutes from "./routes/order.routes.js";
import productRoutes from "./routes/product.routes.js";
import supportCaseRoutes from "./routes/support-case.routes.js";


import { env } from "./config/env.js";
import { supabase } from "./lib/supabase.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/support-cases", supportCaseRoutes);

// Basic API health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ResolveAI API is running",
    environment: env.nodeEnv,
  });
});

// Database connectivity check
app.get("/health/database", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("customers")
      .select("id")
      .limit(1);

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Supabase connection successful",
      database: "connected",
    });
  } catch (error) {
    console.error("Database connection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

app.listen(env.port, () => {
  console.log(`ResolveAI API running on http://localhost:${env.port}`);
});