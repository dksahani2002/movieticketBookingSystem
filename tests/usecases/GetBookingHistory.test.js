const { GetBookingHistory } =
  require("../../src/usecases/GetBookingHistory");

describe("GetBookingHistory use case", () => {
  let bookingRepo;
  let seatRepo;
  let showRepo;
  let usecase;

  beforeEach(() => {
    bookingRepo = {
      findByUserId: jest.fn(),
    };

    seatRepo = {
      findByIds: jest.fn(),
    };

    showRepo = {
      findById: jest.fn(),
    };

    usecase = new GetBookingHistory(
      bookingRepo,
      seatRepo,
      showRepo
    );
  });

  it("uses bookingRepo, seatRepo, showRepo to build history", async () => {
    bookingRepo.findByUserId.mockResolvedValue([
      {
        getBookingId: jest.fn(() => "b1"),
        getShowId: jest.fn(() => "show1"),
        getSeatIds: jest.fn(() => ["s1"]),
        getStatus: jest.fn(() => "CONFIRMED"),
        getBookingDate: jest.fn(() => new Date("2024-01-01")),
      },
    ]);

    showRepo.findById.mockResolvedValue({
      getScreenId: jest.fn(() => "screen1"),
    });

    seatRepo.findByIds.mockResolvedValue([
      { getLabel: jest.fn(() => "A1") },
    ]);

    const result = await usecase.execute("user1");

    expect(result).toEqual([
      {
        bookingId: "b1",
        showId: "show1",
        screenId: "screen1",
        seats: ["A1"],
        status: "CONFIRMED",
        bookingDate: new Date("2024-01-01"),
      },
    ]);
  });

  it("returns empty array when user has no bookings", async () => {
    bookingRepo.findByUserId.mockResolvedValue([]);

    const result = await usecase.execute("user1");

    expect(result).toEqual([]);
  });
});
