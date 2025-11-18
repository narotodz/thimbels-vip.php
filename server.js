const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// API: سيرفر يعطي رقم عشوائي بين 1 و 3
app.get("/thimbles", (req, res) => {
    const ball = Math.floor(Math.random() * 3) + 1;

    res.json({
        result: ball,
        cups: [1, 2, 3]
    });
});

app.listen(3000, () => {
    console.log("Thimbles Server Running on port 3000...");
});
