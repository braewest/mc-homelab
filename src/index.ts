import express from "express";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// app.get("/", (req, res) => {
//     res.send("Homelab backend is running.");
// });

// any route that isn't an API route falls back to index.html
app.use(express.static(path.join(__dirname, "../web/dist")));
app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../web/dist/index.html"));
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});