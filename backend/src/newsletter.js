const express = require("express");
const verifyCustomer = require("./middleware/verifyCustomer");

const router = express.Router();

router.post("/", verifyCustomer, async (req, res) => {
  if (typeof req.body?.email !== "string" || req.body.email.trim().toLowerCase() !== req.customer.email.toLowerCase()) {
    return res.status(400).json({ message: "Use your verified account email." });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ message: "Newsletter subscriptions are currently unavailable." });

  try {
    const response = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ email: req.customer.email, unsubscribed: false }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Newsletter provider returned status", response.status);
      return res.status(502).json({ message: "Could not subscribe right now. Please try again." });
    }
    return res.sendStatus(204);
  } catch {
    return res.status(502).json({ message: "Could not subscribe right now. Please try again." });
  }
});

module.exports = router;
