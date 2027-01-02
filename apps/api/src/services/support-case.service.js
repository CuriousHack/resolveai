
import { supabase } from "../lib/supabase.js";

export const createSupportCase = async ({
  customerId = null,
  orderId = null,
  emailProvider = "gmail",
  emailMessageId,
  senderEmail,
  subject,
  originalMessage,
  attachments = [],
  category = null,
  priority = "normal",
}) => {
  const normalizedProvider = emailProvider.trim().toLowerCase();
  const normalizedMessageId = emailMessageId.trim();
  const normalizedEmail = senderEmail.trim().toLowerCase();

  const { data, error } = await supabase
    .from("support_cases")
    .insert({
      customer_id: customerId,
      order_id: orderId,
      email_provider: normalizedProvider,
      email_message_id: normalizedMessageId,
      sender_email: normalizedEmail,
      subject,
      original_message: originalMessage,
      attachments,
      category,
      priority,
      status: "received",
    })
    .select()
    .single();

  // PostgreSQL unique violation
  if (error?.code === "23505") {
    const { data: existingCase, error: lookupError } =
      await supabase
        .from("support_cases")
        .select("*")
        .eq("email_provider", normalizedProvider)
        .eq("email_message_id", normalizedMessageId)
        .single();

    if (lookupError) {
      throw new Error(
        `Duplicate lookup failed: ${lookupError.message}`
      );
    }

    return {
      supportCase: existingCase,
      duplicate: true,
    };
  }

  if (error) {
    throw new Error(
      `Support case creation failed: ${error.message}`
    );
  }

  return {
    supportCase: data,
    duplicate: false,
  };
};

