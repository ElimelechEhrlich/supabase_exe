import supabase from "./db.js";


export async function getAllProducts() {
    const { data, error } = await supabase.from("products").select("*")
    if (error) throw error
    return data
}

export async function getProductsById(id) {
    const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    if (error) throw error
    return data
}



export{
    getAllProducts,
    getProductsById
}