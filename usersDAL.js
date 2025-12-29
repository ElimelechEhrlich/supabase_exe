import supabase from "./db.js";

export async function getAllUsers() {
    const { data, error } = await supabase.from("users").select("*")
    if (error) throw error
    return data
}

export async function insertTo(username, password) {
    const { data, error } = await supabase.from("users").insert({ username, password })
    if (error) throw error
    return data
}

export async function getUserById(id) {
    const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    if (error) throw error
    return data
}

console.log(await getAllUsers());


export{
    getAllUsers,
    insertTo,
    getUserById
}