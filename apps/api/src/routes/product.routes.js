import express from "express";

import {
    findProductBySku
} from "../services/product.service.js";

const router = express.Router();

router.get("/sku/:sku", async (req, res) => {
    try {
        const { sku } = req.params;

        if (!sku || !/^[A-Z0-9\-]+$/i.test(sku)) {
            return res.status(400).json({
                success: false,
                message: "A valid SKU is required",
            });
        }

        const product = await findProductBySku(sku);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        res.status(200).json({
            success: true,
            data: product,
        });
    } catch (error) {
        console.error("Error fetching product by SKU:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to retrieve product",
        });
    }
});

export default router;