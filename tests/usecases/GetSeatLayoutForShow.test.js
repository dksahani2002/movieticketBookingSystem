const { GetSeatLayoutForShow } = require("../../src/usecases/GetSeatLayoutForShow");

describe("GetSeatLayoutForShow use case", () => {
  test("returns layout built from seats, bookings and locks", async () => {
    const showRepo = {
      findById: jest.fn().mockResolvedValue({
        getScreenId: () => "screen1",
      }),
    };

    const seatRepo = {
      findByScreenId: jest.fn().mockResolvedValue([
        {
          getSeatId: () => "s1",
          getRow: () => 1,
          getColumn: () => 1,
        },
        {
          getSeatId: () => "s2",
          getRow: () => 1,
          getColumn: () => 2,
        },
      ]),
    };

    const bookingRepo = {
      findBookedSeatIdsByShowId: jest.fn().mockResolvedValue(["s1"]),
    };

    const seatLockService = {
      getLockedSeatIds: jest.fn().mockResolvedValue(["s2"]),
    };

    const usecase = new GetSeatLayoutForShow(
      showRepo,
      seatRepo,
      bookingRepo,
      seatLockService
    );

    const layout = await usecase.execute("show1");

    expect(showRepo.findById).toHaveBeenCalledWith("show1");
    expect(seatRepo.findByScreenId).toHaveBeenCalledWith("screen1");
    expect(bookingRepo.findBookedSeatIdsByShowId).toHaveBeenCalledWith("show1");
    expect(seatLockService.getLockedSeatIds).toHaveBeenCalledWith("show1");

    expect(layout).toEqual({
      rows: 1,
      columns: 2,
      seats: [
        {
          seatId: "s1",
          row: 1,
          column: 1,
          status: "BOOKED",
        },
        {
          seatId: "s2",
          row: 1,
          column: 2,
          status: "LOCKED",
        },
      ],
    });
  });

  test("throws error when show not found", async () => {
    const showRepo = {
      findById: jest.fn().mockResolvedValue(null),
    };

    const seatRepo = { findByScreenId: jest.fn() };
    const bookingRepo = { findBookedSeatIdsByShowId: jest.fn() };
    const seatLockService = { getLockedSeatIds: jest.fn() };

    const usecase = new GetSeatLayoutForShow(
      showRepo,
      seatRepo,
      bookingRepo,
      seatLockService
    );

    await expect(usecase.execute("invalid-show")).rejects.toThrow(
      "Show not found"
    );
  });
});
