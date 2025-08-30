const express = require("express");

const app = express();
const cors = require("cors")


const db = require("./models")

require("dotenv").config();
const PORT = process.env.PORT
const clientPORT = process.env.clientPORT

const voteRoute = require("./Routes/voteQuestionroute")
const commentsroute = require("./Routes/commentsRoute")

const likeRoute = require("./Routes/likeRoute")

const authRoute = require("./Routes/authRelated/Authentication")
const authorizationRoute = require("./Routes/authRelated/Authorization")
const refresh = require("./Routes/authRelated/Refreshtoken")

app.use(express.json())


app.use(cors({
    origin: 5173,
    credentials: true,
}))

app.use("/api", voteRoute)
app.use("/api", commentsroute)
app.use("/api", likeRoute)

app.use("/auth", authRoute)
app.use("/auth", authorizationRoute)
app.use("/auth", refresh)


db.sequelize.authenticate()
    .then(() => {
        console.log("DB connected from server.js");
    })
    .catch(err => {
        console.error("Unable to connect to the DB:", err);
    });


db.sequelize.sync({ force: false }).then(() => {
    console.log("Database synced");

    // Start server
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});