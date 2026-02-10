export interface SeatLockService {
    lockSeats(showId: string, seatIds: string[], ttlSeconds: number): Promise<boolean>;
    releaseSeats(showId: string, seatIds: string[] ): Promise<void>;
    getLockedSeatIds( showId: string ): Promise<string[]>;
}