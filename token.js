// api/token.js
// Example: GET /api/token?uid=123&password=abc
export default function handler(req, res) {
  const uid = req.query.uid || "";
  const password = req.query.password || "";
  if (!uid || !password) {
    return res.status(400).json({ error: "missing uid or password" });
  }
  // Create a simple test token (base64 of uid:password:timestamp) - for testing only
  const ts = Math.floor(Date.now() / 1000);
  const tokenPayload = `${uid}:${password}:${ts}`;
  const token = Buffer.from(tokenPayload).toString('base64');
  return res.status(200).json({
    status: "ok",
    token: token,
    generated_at: ts
  });
}
