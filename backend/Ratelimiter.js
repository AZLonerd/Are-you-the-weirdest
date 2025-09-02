// Ratelimiter.js
const client = require("./Redisclient")
function rateLimiter({ secondsWindow, allowedHits }) {
    return async function (req, res, next) {
        try {
            const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
            const request = await client.incr(ip);

            let ttl;
            if (request === 1) {
                await client.expire(ip, secondsWindow);
                ttl = secondsWindow;
            } else {
                ttl = await client.ttl(ip);
            }

            if (request > allowedHits) {
                return res.status(429).json({ response: "error", calls: request, ttl });
            }

            req.requests = request;
            next();
        } catch (err) {
            console.error(err);
            next(err);
        }
    }
}

module.exports = rateLimiter;
