const express = require("express");
const app = express();

// 🔹 Gesuchtes Pet
const TARGET_PET = "Los Combinasion";
const TARGET_KEY = "Luca123";

// 🔹 API Endpoint
app.get((req, res) => {
  const { pet, key } = req.query;

  if(key !== TARGET_KEY) return res.json({success:false, message:"❌ Ungültiger Key"});
  if(pet !== TARGET_PET) return res.json({success:false, message:"❌ Nur Los Combinasion wird unterstützt"});

  res.json({
    success: true,
    found: true,
    server: "server_1",
    message: `${TARGET_PET} gefunden auf server_1`
  });
});

module.exports = app;
