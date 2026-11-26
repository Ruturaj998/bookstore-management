const { getApps, initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

module.exports = async function verifyCustomer(req, res, next) {
  const token = req.get("Authorization")?.match(/^Bearer ([^\s]+)$/i)?.[1];
  if (!token) return res.status(401).json({ message: "Sign in to continue." });
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) return res.status(503).json({ message: "Customer sign-in is not configured." });

  let identity;
  try {
    const app = getApps()[0] ?? initializeApp({ projectId });
    identity = await getAuth(app).verifyIdToken(token);
  } catch {
    return res.status(401).json({ message: "Your session has expired. Sign in again." });
  }
  if (!identity.email_verified || !identity.email) {
    return res.status(403).json({ message: "Verify your email and sign in again." });
  }

  req.customer = { uid: identity.uid, email: identity.email };
  next();
};
