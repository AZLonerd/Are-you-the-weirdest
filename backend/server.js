const express = require("express");
const cors = require("cors");
const { createClient } = require("redis");
require("dotenv").config();

const rateLimiter = require("./Ratelimiter")
const app = express();
const db = require("./models");

const PORT = process.env.PORT;
const clientPORT = process.env.clientPORT;

// Routes
const voteRoute = require("./Routes/voteQuestionroute");
const commentsRoute = require("./Routes/commentsRoute");
const likeRoute = require("./Routes/likeRoute");
const authRoute = require("./Routes/authRelated/Authentication");
const authorizationRoute = require("./Routes/authRelated/Authorization");
const refresh = require("./Routes/authRelated/Refreshtoken");

// Middleware
app.use(express.json());
app.use(cors({
    origin: clientPORT, // must include protocol
    credentials: true,
}));

app.use("/api", voteRoute);
app.use("/api", commentsRoute);
app.use("/api", likeRoute);

app.use("/auth", authRoute);
app.use("/auth", authorizationRoute);
app.use("/auth", refresh);



app.get("/test-rate", rateLimiter({ secondsWindow: 30, allowedHits: 5 }), (req, res) => {
    res.send(`Request #${req.requests} successful`);
});

db.sequelize.authenticate()
    .then(() => {
        console.log("DB connected from server.js");
    })
    .catch(err => {
        console.error("Unable to connect to the DB:", err);
    });

db.sequelize.sync({ force: false }).then(() => {
    console.log("Database synced");

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
});
