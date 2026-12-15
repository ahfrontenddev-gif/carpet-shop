import "server-only";

import { Client, TablesDB, Storage, Account } from "node-appwrite";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT!)
  .setProject(process.env.APPWRITE_PROJECT_ID!)
  .setKey(process.env.APPWRITE_API_KEY!);

export const storage = new Storage(client);
export const tablesDB = new TablesDB(client);
export const accuont = new Account(client)

export const DATABASE_ID = process.env.APPWRITE_DATABASE_ID!;
export const PRODUCTS_TABLE_ID = process.env.APPWRITE_PRODUCTS_TABLE_ID!;
export const CARTS_TABLE_ID = process.env.APPWRITE_CART_ITEMS_TABLE_ID!;
