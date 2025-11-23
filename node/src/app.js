import express from "express";
import cors from 'cors'
import dotenv from 'dotenv'

import authRoute from "./Routes/auth.js"
import items from "../src/Routes/items.js"

dotenv.config()
const app = express()
app.use(express.json())
const serverPort = process.env.SERVER_PORT

app.use(cors({
    methods: "*",
    origin: "*",
    allowedHeaders: "*",
    exposedHeaders: "*"
}))

app.use("/api/auth", authRoute);
app.use("/api/items", items);

app.listen(serverPort, () => {
    console.log(`serevr is successfully connected port is ${serverPort}`)
})
