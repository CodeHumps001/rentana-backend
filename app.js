import express from "express";
import morgan from "morgan";

const app = express();

//middlewares
app.use(express.json());
app.use(morgan());

app.use((req, res, next) => {
  res.on("finish", () => {
    const method = req.method;
    const url = req.url;
    const status = res.statusCode;
    console.log(`${method} ${url} -- ${status}`);
  });

  next();
});

//ROUTES
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "app is health" });
});

//listen
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Rentana is running on localhost:${PORT}`);
});
