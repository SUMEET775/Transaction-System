const express = require("express")
const authRoutes = require("./routes/auth.routes")
const accountRouter = require("../src/routes/account.route")
const cookieParser = require("cookie-parser")
const transactionRouter = require("./routes/transaction.route")
const app = express()
app.use(express.json())
app.use(cookieParser())



app.use("/api/auth",authRoutes)
app.use("/api/accounts",accountRouter)
app.use("/api/transaction",transactionRouter)
module.exports = app;