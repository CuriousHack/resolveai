
import express from "express";
import { findOrderByNumber } from "../services/order.service.js";

const router = express.Router();

router.get("/:orderNumber", async (req, res) => {
  try {
    const { orderNumber } = req.params;

    if (!orderNumber || !/^ORD-\d+$/i.test(orderNumber)) {
      return res.status(400).json({
        success: false,
        message: "A valid order number is required",
      });
    }

    const order = await findOrderByNumber(orderNumber);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error("Order lookup error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve order",
    });
  }
});

export default router;
