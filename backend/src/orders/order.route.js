const express = require("express");
const { createAOrder, getMyOrders } = require("./order.controller");
const verifyCustomer = require("../middleware/verifyCustomer");

const router = express.Router();
router.post("/", verifyCustomer, createAOrder);
router.get("/me", verifyCustomer, getMyOrders);

module.exports = router;
