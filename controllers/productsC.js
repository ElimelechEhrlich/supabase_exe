import { getAllProducts } from "../productsDAL.js"
import { getAllUsers } from "../usersDAL.js"

const getProducts = async (req, res, next) => {
    const products = await getAllProducts()
    try {
        res.json(products)
    } catch (error) {
        console.error(error);
        res.status().json({error})
    }
}

export {
    getProducts
}