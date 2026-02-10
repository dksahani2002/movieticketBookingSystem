const { Booking } = require("../../src/domain/Booking");

describe("Booking Domain Model", () => {
  test("creates booking with valid data", () => {
    const bookingId = "booking-123";
    const userId = "user-123";
    const showId = "show-123";
    const seatIds = ["seat-1", "seat-2"];
    const status = "CONFIRMED";
    const bookingDate = new Date();

    const booking = new Booking(
      bookingId,
      userId,
      showId,
      seatIds,
      status,
      bookingDate
    );

    expect(booking.getBookingId()).toBe(bookingId);
    expect(booking.getUserId()).toBe(userId);
    expect(booking.getShowId()).toBe(showId);
    expect(booking.getSeatIds()).toEqual(seatIds);
    expect(booking.getStatus()).toBe(status);
    expect(booking.getBookingDate()).toBe(bookingDate);
  });

  test("throws error when bookingId is empty", () => {
    expect(() => {
      new Booking("", "user-123", "show-123", ["seat-1"], "CONFIRMED", new Date());
    }).toThrow("Booking ID cannot be empty");
  });

  test("throws error when seatIds is empty", () => {
    expect(() => {
      new Booking("booking-123", "user-123", "show-123", [], "CONFIRMED", new Date());
    }).toThrow("At least one seat must be booked");
  });

  test("throws error when seatIds is null", () => {
    expect(() => {
      new Booking(
        "booking-123",
        "user-123",
        "show-123",
        null,
        "CONFIRMED",
        new Date()
      );
    }).toThrow("At least one seat must be booked");
  });

  test("confirmBooking throws error when already confirmed", () => {
    const booking = new Booking(
      "booking-123",
      "user-123",
      "show-123",
      ["seat-1"],
      "CONFIRMED",
      new Date()
    );

    expect(() => {
      booking.confirmBooking();
    }).toThrow("Booking already confirmed");
  });
});
