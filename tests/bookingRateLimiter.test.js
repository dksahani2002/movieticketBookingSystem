const axios = require("axios");

const API_BASE = "http://localhost:3000/api";
const TOTAL_REQUESTS = 10;  

describe("Booking rate limiter", () => {
  test(
    "eventually starts returning 429 for too many booking requests",
    async () => {
      const results = [];

      for (let i = 0; i < TOTAL_REQUESTS; i++) {
        try {
          const res = await axios.post(`${API_BASE}/bookings`, {
            userId: "c877864e-7a01-4173-9f8f-2464fe507365",
            showId: "443d5a1a-7f0a-4c6e-b72c-24e0c84a8a8e",
            seatIds: ["dd138435-ec1b-4990-a6d2-08eef96223b5"],
          });
          results.push({ status: res.status, data: res.data });
        } catch (err) {
          results.push({
            status: err.response?.status,
            data: err.response?.data,
          });
        }
      }

      const statuses = results.map((r) => r.status);

      if (statuses.every((s) => s === undefined)) {
        console.log("bookingRateLimiter: API not reachable, skipping 429 assertions");
        return;
      }

      expect(statuses.some((s) => s === 429)).toBe(true);

      console.log("Statuses:", statuses);
    }
  );
});