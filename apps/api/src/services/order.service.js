
import { supabase } from "../lib/supabase.js";

export const findOrderByNumber = async (orderNumber) => {
  const normalizedOrderNumber = orderNumber.trim().toUpperCase();

  const { data, error } = await supabase
    .from("orders")
    .select(`
      id,
      order_number,
      total_amount,
      currency,
      payment_status,
      delivery_status,
      purchased_at,
      delivered_at,
      customers (
        id,
        full_name,
        email,
        phone
      ),
      order_items (
        id,
        product_id,
        product_name,
        quantity,
        unit_price,
        products (
          id,
          sku,
          name,
          return_window_days
        )
      )
    `)
    .eq("order_number", normalizedOrderNumber)
    .maybeSingle();

  if (error) {
    throw new Error(`Order lookup failed: ${error.message}`);
  }

  return data;
};
