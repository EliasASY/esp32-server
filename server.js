const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let systemState = {
  mode: "MANUAL",
  setpoint: 14,
  motorPower: 0,
  temperature: 0,
  humidity: 0
};

app.get("/", (req, res) => {
  res.send("Servidor ESP32 activo 🚀");
});

app.get("/state", (req, res) => {
  res.json(systemState);
});

app.post("/update", (req, res) => {
  systemState = { ...systemState, ...req.body };
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Servidor listo en puerto", PORT);
});
