const mongoose = require("mongoose");
const Order = require("./order.model");
const Book = require("../books/book.model");

const validText = (value, max = 120) => typeof value === "string" && value.trim().length > 0 && value.trim().length <= max;
const addressFields = ["street", "city", "state", "country", "zipcode"];

async function createAOrder(req, res) {
  const { name, phone, address, productIds } = req.body ?? {};
  if (!validText(name) || !validText(phone, 32) || !addressFields.every((field) => validText(address?.[field])) ||
      !Array.isArray(productIds) || !productIds.length || productIds.length > 100 ||
      !productIds.every((id) => typeof id === "string" && mongoose.isObjectIdOrHexString(id))) {
    return res.status(400).json({ message: "Check your delivery details and cart." });
  }

  const ids = Array.from(new Set(productIds.map((id) => id.toLowerCase())));
  if (ids.length !== productIds.length) return res.status(400).json({ message: "Remove duplicate books from your cart." });

  try {
    const books = await Book.find({ _id: { $in: ids } }).select("newPrice");
    if (books.length !== ids.length || books.some(({ newPrice }) => !Number.isFinite(newPrice) || newPrice < 0)) {
      return res.status(409).json({ message: "A book in your cart is no longer available." });
    }
    const totalCents = books.reduce((sum, book) => sum + Math.round(book.newPrice * 100), 0);
    const order = await Order.create({
      customerUid: req.customer.uid,
      email: req.customer.email,
      name: name.trim(),
      phone: phone.trim(),
      address: Object.fromEntries(addressFields.map((field) => [field, address[field].trim()])),
      productIds: ids,
      totalPrice: totalCents / 100,
    });
    return res.status(201).json(order);
  } catch (error) {
    console.error("Error creating order", error);
    return res.status(500).json({ message: "Failed to create order." });
  }
}

async function getMyOrders(req, res) {
  try {
    // Orders created before account IDs were stored need an explicit ownership migration.
    const orders = await Order.find({ customerUid: req.customer.uid }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    console.error("Error fetching orders", error);
    return res.status(500).json({ message: "Failed to fetch orders." });
  }
}

module.exports = { createAOrder, getMyOrders };
