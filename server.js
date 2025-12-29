import express from "express"
import { config } from 'dotenv'
import { isUserExsist, validateuser, validateuserToNext } from "./controllers/usersC.js"
import { getProducts } from "./controllers/productsC.js"
config()

const app = express()
const port = process.env.PORT

app.use(express.json())

app.get("/products", validateuserToNext, getProducts)
app.post("/login", isUserExsist, validateuser)

app.listen(port, () => {
    console.log(`server runing on http://localhost:${port}`);
})