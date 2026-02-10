const axios = require("axios");

const API_BASE = "http://localhost:3000/api";
const CONCURRENCY = 50;

 
const SHOW_ID = "443d5a1a-7f0a-4c6e-b72c-24e0c84a8a8e";
const SEAT_IDS = ["b4c2d8ce-8d72-4776-8574-82ed2d12a701","ea6e921c-f241-4ce2-a93a-d777905e4ce5"];  

describe("Booking concurrency", () => {
  test("only one booking should succeed for the same seat", async () => {
    const promises = [];

    for (let i = 0; i < CONCURRENCY; i++) {
      const body = {
        userId: `test_user_${Date.now()}_${i}`,
        showId: SHOW_ID,
        seatIds: SEAT_IDS,
      };

      promises.push(
        axios
          .post(`${API_BASE}/bookings`, body)
          .then((res) => ({
            ok: true,
            status: res.status,
            data: res.data,
          }))
          .catch((err) => ({
            ok: false,
            status: err.response?.status,
            data: err.response?.data,
          }))
      );
    }

    const results = await Promise.all(promises);
    const successes = results.filter((r) => r.ok);
    const failures = results.filter((r) => !r.ok);

    console.log("Successes:", successes.length);
    console.log("First few failures:", failures.slice(0, 5));

    expect(successes.length).toBeLessThanOrEqual(1);

     
  });
});