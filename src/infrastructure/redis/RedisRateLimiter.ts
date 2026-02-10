import { Request, Response, NextFunction } from "express";
import { RedisClient } from "./RedisClient";

export function createRateLimiter(options: {
  windowSeconds: number;
  maxRequests: number;
  keyPrefix?: string;
}) {
  const { windowSeconds, maxRequests, keyPrefix = "rate_limit" } = options;

  return async function rateLimiter(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const ip = req.ip || req.headers["x-forwarded-for"]?.toString() || "unknown";
      const userId = (req.body && (req.body.userId as string)) || "anonymous";
      const key = `${keyPrefix}:${userId}:${ip}`;

      const ttlSeconds = windowSeconds.toString();

      const lua = `
        local current = redis.call("INCR", KEYS[1])
        if current == 1 then
          redis.call("EXPIRE", KEYS[1], ARGV[1])
        end
        return current
      `;

      const currentCount = await RedisClient.eval(lua, 1, key, ttlSeconds);

      if (typeof currentCount === "number" && currentCount > maxRequests) {
        res.status(429).json({
          message: "Too many requests, please try again later.",
        });
        return;
      }

      next();
    } catch (err) {
      console.error("Rate limiter error:", err);
      next();
    }
  };
}