
const { createClient } = require("redis");

const client = createClient({
    url: "redis://127.0.0.1:6379"
});

client.on("error", (err) => console.error("Redis Client Error:", err));

(async () => {
    try {
        await client.connect();
        console.log("✅ Redis connected");
    } catch (err) {
        console.error("Failed to connect Redis:", err);
    }
})();

module.exports = client;
