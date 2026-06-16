import { supabase } from '../supabase/supabaseClient';

export async function getPaciente() {
    const { data, error } = await supabase.from("pacientes").select("*").order("id", { ascending: true })
    
    if (error) {
        throw error
    }

    return data
}

export async function createPaciente(paciente) {
    const { data, error } = await supabase.from("pacientes").insert([paciente]).select()
    
    if (error) {
        throw error
    }

    return data
}


export async function deletePaciente(id) {
    const { error } = await supabase.from("pacientes").delete().eq("id", id)
    
    if (error) {
        throw error
    } 
    return data
}
