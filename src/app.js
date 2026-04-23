
const express = require('express');
const cookieParser = require("cookie-parser");








const app = express();//server instacnce Creation


app.use(express.json());//
app.use(cookieParser());

/**
 * -Routes requird
 */

const authRouter = require("./routes/auth.routes");

const accountRouter = require("./routes/account.route")


/**
 * -Routes Use
 */

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);

module.exports = app;