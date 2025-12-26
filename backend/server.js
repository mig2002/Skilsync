const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const health = require("./routes/routes.health");
const Auth = require("./routes/auth.routes");
const cookie = require("cookie-parser");
const cookieParser = require("cookie-parser");



dotenv.config();
connectDB();

const app = express();
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/health", health);
app.use("/api/auth",Auth);
app.use("/api/test", require("./routes/test.routes"));
app.use("/api/users", require("./routes/User.routes"));
app.use("/api/resume", require("./routes/resume.routes"));
app.use("/api/jobs", require("./routes/job.routes"));
app.use("/api/recommendations", require("./routes/recommendation.routes"));
app.use("/api/applications",require("./routes/application.routes"));





const PORT = process.env.PORT || 5000 ;
app.listen(PORT,() => {
  console.log(`Server running on port ${PORT}`);
});