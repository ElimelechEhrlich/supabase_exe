import supabase from "../db.js";

async function getAllUsers() {
    const { data, error } = await supabase.from("users").select("*")
    if (error) throw error
    return data
}

async function insertTo(username, password) {
    const { data, error } = await supabase.from("users").insert({ username, password })
    if (error) throw error
    return data
}

async function getUserById(id) {
    const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", id)
    if (error) throw error
    return data
}

export {
    getAllUsers,
    insertTo,
    getUserById
}