import fs from "fs/promises";
import { v4 as uuidv4 } from "uuid";

const DATA_FILE = "./repository/products.json";

async function readData() {
  const data = await fs.readFile(DATA_FILE, "utf8");
  if (!data.trim()) {
    return [];
  }
  return JSON.parse(data);
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

const getAll = async () => {
  const products = await readData();
  return products;
};

const createProduct = async (productData) => {
  const products = await readData();
  const date = new Date();
  const isActive = productData.isActive || true;
  const newProduct = {
    id: uuidv4(),
    ...productData,
    createdAt: date.toISOString(),
    isActive: isActive,
  };
  products.push(newProduct);
  await writeData(products);
  return newProduct;
};

const updateProduct = async (id, updates) => {
  const products = await readData();
  const index = products.findIndex((product) => product.id === Number(id));
  if (index === -1) return null;

  products[index] = {
    id: users[index].id,
    name: updates.name,
    price: updates.price,
    category: updates.category,
    stock: updates.stock,
    createdAt: users[index].createdAt,
  };
  await writeData(products);
  return products[index];
};

const pacthProduct = async (id, updates) => {
  const products = await readData();
  const index = products.findIndex((product) => product.id === Number(id));
  if (index === -1) return null;

  products[index] = { ...products[index], ...updates };
  await writeData(products);
  return products[index];
};

const deleteProduct = async (id) => {
  const products = await readData();
  const filtered = products.filter((product) => product.id !== Number(id));
  console.log(filtered);
  if (products.length === filtered.length) return null;
  await writeData(filtered);
  return true;
};

export { getAll, createProduct, updateProduct, deleteProduct, pacthProduct };
