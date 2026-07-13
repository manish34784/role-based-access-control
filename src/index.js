const express = require("express")
const mongoose = require("mongoose")
const dotenv = require('dotenv');
const { authRouter } = require("./routes/authRoutes");
const { userRouter } = require("./routes/userRoutes");
dotenv.config()


const app = express();

// Middlewares
app.use(express.json())

// Routes
app.use("/api/auth", authRouter)
app.use("/api/users", userRouter)

// Start the server
const PORT = process.env.PORT || 5102
const connectionUrl = process.env.MONGO_LONG_URL
mongoose.connect(connectionUrl)
  .then(({ connection }) => {
    const { host, name } = connection
    // console.log("DB connected: ", { host, name })
    app.listen(PORT, () => { console.log("App is listening on PORT: ", PORT) })
  }).catch((err) => {
    // console.log("Error connecting to DB: ", { err })
    process.exit(1)
  })