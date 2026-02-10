import Redis from "ioredis";
import {env} from "../../Config/env";
export const RedisClient  =new Redis({
    host: env.redis.host,
    port: env.redis.port,
    password: env.redis.password || undefined
});