import express from "express"
import { config } from 'dotenv'
import { validateuser } from "./controlers/usersC.js"
import { getProducts } from "./controlers/productsC.js"
import { isUserExsist, validateuserToNext } from "./midlewares/usersM.js"
config()

const app = express()

app.use(express.json())

app.get("/products", validateuserToNext, getProducts)
app.post("/login", isUserExsist, validateuser)

app.listen(process.env.PORT, () => {console.log(`server runing on http://localhost:${process.env.PORT}`)})

