const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("✅ Custom Domain Node.js Server Running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
