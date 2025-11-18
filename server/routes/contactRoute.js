import express from "express";
const router = express.Router();

// Contact POST route
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // ဒီနေရာမှာ database ထဲသို့သိမ်းမယ်ဆိုရင် mongoose သုံးလို့ရတယ်။
  // အခု sample အနေနဲ့ response ပြန်ပေးမယ်။
  res.json({ success: true, msg: "Message received successfully!" });
});

export default router;
