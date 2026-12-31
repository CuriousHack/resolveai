import express from "express";
import { findCustomerByEmail } from "../services/customer.service.js";

const router = express.Router();

router.get("/email/:email", async (req, res) => {
  try {
    const { email } = req.params;

    if (!email || !email.includes("@")) {
      return res.status(400).json({
        success: false,
        message: "A valid email address is required",
      });
    }

    const customer = await findCustomerByEmail(email);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    console.error(error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve customer",
    });
  }
});

export default router;