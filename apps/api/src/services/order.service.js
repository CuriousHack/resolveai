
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
          description,
          price,
          currency,
          return_window_days
        )
      )
    `)
    .eq("order_number", normalizedOrderNumber)
    .maybeSingle();

  if (error) {
    throw new Error(`Order lookup failed: ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const items = data.order_items.map((item) => {
    const product = item.products;

    return {
      orderItemId: item.id,
      productId: item.product_id,

      productName: item.product_name,
      sku: product?.sku ?? null,

      quantity: item.quantity,
      unitPrice: Number(item.unit_price),
      lineTotal:
        Number(item.unit_price) * item.quantity,

      productDetails: product
        ? {
            description: product.description,
            returnWindowDays: product.return_window_days,
            currency: product.currency,
          }
        : null,
    };
  });

  return {
    id: data.id,
    orderNumber: data.order_number,

    totalAmount: Number(data.total_amount),
    currency: data.currency,

    paymentStatus: data.payment_status,
    deliveryStatus: data.delivery_status,

    purchasedAt: data.purchased_at,
    deliveredAt: data.delivered_at,

    customer: data.customers,

    items,
  };
};
