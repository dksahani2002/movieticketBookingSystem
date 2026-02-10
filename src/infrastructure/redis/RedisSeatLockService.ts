import { SeatLockService } from "../../ports/SeatLockService";
import { RedisClient } from "./RedisClient";

export class RedisSeatLockService implements SeatLockService {
    private getRedisKey(showId: string,seatId: string): string {
        return `seat_locks:${showId}:${seatId}`;
    }
    
    async lockSeats(showId: string, seatIds: string[], ttlSeconds: number): Promise<boolean> {
        if(seatIds.length===0){
            return false;
        } 
        const keys=seatIds.map(seatId=>this.getRedisKey(showId, seatId));
        const luaScript = `
            for i = 1, #KEYS do
                if redis.call("EXISTS", KEYS[i]) == 1 then
                return 0
                end
            end

            for i = 1, #KEYS do
                redis.call("SET", KEYS[i], "LOCKED", "EX", ARGV[1])
            end

            return 1
        `;
        const result = await RedisClient.eval(luaScript,
             keys.length,
              ...keys,
               ttlSeconds
            );

        return result === 1;
    }
    async releaseSeats(showId: string, seatIds: string[]): Promise<void> {
        if(seatIds.length===0){
            return;
        } 
        const keys=seatIds.map(seatId=>this.getRedisKey(showId, seatId));
        await RedisClient.del(...keys);
    }
    async getLockedSeatIds(showId: string): Promise<string[]> {
        const pattern=`seat_locks:${showId}:*`;
        const keys=await RedisClient.keys(pattern);
        return keys.map(key=>key.split(":")[2]);
    }
} 