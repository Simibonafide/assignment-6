import fs from "fs/promises";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { generateAccessToken } from "../utils/jwt.js";

const DATA_FILE = "./repository/admin.json";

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

async function register(userData) {
  const authUsers = await readData();

  const exists = authUsers.find((u) => u.email === userData.email);
  if (exists) {
    throw new Error("user already exists");
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  const newUser = {
    id: uuidv4(),
    email: userData.email,
    name: userData.name,
    password: hashedPassword,
    role: "admin",
  };

  authUsers.push(newUser);
  await writeData(authUsers);

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
  };
}

async function login({ email, password }) {
  const users = await readData();
  const user = users.find((u) => u.email === email);
  if (!user) {
    throw new Error("unauthorized");
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error("unauthorized");
  }

  const successUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  const accessToken = generateAccessToken(successUser);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    accessToken: accessToken,
  };
}

async function refresh(oldRefreshToken) {
  const users = await readData();
  const user = users.find((u) => u.refresh === oldRefreshToken);

  if (!user) throw new Error("Invalid refresh Token");

  return generateAccessToken(user);
}

export { register, login, refresh };
