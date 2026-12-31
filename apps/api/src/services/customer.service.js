import { supabase } from "../lib/supabase.js";

export const findCustomerByEmail = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();

  const { data, error } = await supabase
    .from("customers")
    .select("id, full_name, email, phone, created_at")
    .ilike("email", normalizedEmail)
    .maybeSingle();

  if (error) {
    throw new Error(`Customer lookup failed: ${error.message}`);
  }

  return data;
};