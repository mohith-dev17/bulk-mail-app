const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send-mail", async (req, res) => {
  const { subject, body, recipients } = req.body;

  if (!subject || !body || !recipients) {
    return res.json({ message: "Please fill all fields" });
  }

  console.log("Mail Data:", {
    subject,
    body,
    recipients,
  });

  res.json({
    message: "Mail request received successfully",
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});