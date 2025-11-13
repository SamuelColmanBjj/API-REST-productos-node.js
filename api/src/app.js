import express from "express";
import dotenv from "dotenv";
import cors from "cors"; 
import connectDB from "./config/db.js";
import productRoutes from "./routes/products.js";
import { swaggerDocs } from "./config/swagger.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors());  

// Conexión a MongoDB
connectDB();

// Rutas
app.use("/api/products", productRoutes);

swaggerDocs(app);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
