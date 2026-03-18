import express from "express";
import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.use("/products", productRoutes);
app.use("/auth", authRoutes);
app.use(errorMiddleware);

const PORT = process.env.PORT || 3008;

app.listen(PORT, () => {
  console.log(`server running on port http://localhost:${PORT}`);
});
