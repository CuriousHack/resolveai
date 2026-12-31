
import { supabase } from "../lib/supabase.js";

export const findProductById = async (productId) => {
  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      sku,
      name,
      description,
      price,
      currency,
      return_window_days
    `)
    .eq("id", productId)
    .maybeSingle();

  if (error) {
    throw new Error(`Product lookup failed: ${error.message}`);
  }

  return data;
};

export const findProductBySku = async (sku) => {
  const normalizedSku = sku.trim().toUpperCase();

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      sku,
      name,
      description,
      price,
      currency,
      return_window_days
    `)
    .eq("sku", normalizedSku)
    .maybeSingle();

  if (error) {
    throw new Error(`Product lookup failed: ${error.message}`);
  }

  return data;
};
