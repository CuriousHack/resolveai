
import express from "express";

import {
  createSupportCase,
} from "../services/support-case.service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      customerId,
      orderId,
      emailProvider,
      emailMessageId,
      senderEmail,
      subject,
      originalMessage,
      attachments,
      category,
      priority,
    } = req.body;

    // Validate required fields
    if (
      !emailMessageId ||
      !senderEmail ||
      !subject ||
      !originalMessage
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required support case fields",
      });
    }

    if (
      typeof senderEmail !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid sender email is required",
      });
    }

    if (
      attachments !== undefined &&
      !Array.isArray(attachments)
    ) {
      return res.status(400).json({
        success: false,
        message: "Attachments must be an array",
      });
    }

    const result = await createSupportCase({
      customerId,
      orderId,
      emailProvider,
      emailMessageId,
      senderEmail,
      subject,
      originalMessage,
      attachments,
      category,
      priority,
    });

    return res.status(result.duplicate ? 200 : 201).json({
      success: true,
      duplicate: result.duplicate,
      message: result.duplicate
        ? "This email has already been processed"
        : "Support case created successfully",
      data: result.supportCase,
    });

  } catch (error) {
    console.error("Support case error:", error.message);
    console.log("error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create support case",
    });
  }
});

export default router;
