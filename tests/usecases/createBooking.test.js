jest.mock("uuid", () => ({
    v4: jest.fn(() => "test-uuid"),
  }));
const { CreateBooking } = require("../../src/usecases/CreateBooking");



function createMock(override = {}) {
  return {
    bookingRepository: {
      save: jest.fn(),
      findBookedSeatIdsByShowId: jest.fn().mockResolvedValue([]),
    },
    showRepository: {
      findById: jest.fn().mockResolvedValue({ id: "test-show-id" }),
    },
    seatRepository: {
      findByIds: jest.fn().mockResolvedValue([
        { id: "test-seat-id1" },
        { id: "test-seat-id2" },
      ]),
    },
    seatLockService: {
      lockSeats: jest.fn().mockResolvedValue(true),
      releaseSeats: jest.fn().mockResolvedValue(true),
    },
    paymentService: {
      charge: jest.fn().mockResolvedValue("SUCCESS"),
    },
    ...override,
  };
}

describe("CreateBooking usecase", () => {
  test("creates booking when seats are available, lock and payment are successful", async () => {
    const mocks = createMock();

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    const output = await usecase.execute({
      userId: "test-user-id",
      showId: "test-show-id",
      seatIds: ["test-seat-id1", "test-seat-id2"],
    });

    expect(mocks.showRepository.findById).toHaveBeenCalledWith("test-show-id");
    expect(mocks.seatRepository.findByIds).toHaveBeenCalledWith([
      "test-seat-id1",
      "test-seat-id2",
    ]);
    expect(
      mocks.bookingRepository.findBookedSeatIdsByShowId
    ).toHaveBeenCalledWith("test-show-id");
    expect(mocks.seatLockService.lockSeats).toHaveBeenCalled();
    expect(mocks.paymentService.charge).toHaveBeenCalled();
    expect(mocks.bookingRepository.save).toHaveBeenCalled();
    expect(mocks.seatLockService.releaseSeats).toHaveBeenCalled();

    expect(output).toEqual({
      bookingId: "test-uuid",
    });
  });

  test("throws when some seats are already booked", async () => {
    const mocks = createMock({
      bookingRepository: {
        save: jest.fn(),
        findBookedSeatIdsByShowId: jest
          .fn()
          .mockResolvedValue(["test-seat-id1"]),
      },
    });

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "test-show-id",
        seatIds: ["test-seat-id1", "test-seat-id2"],
      })
    ).rejects.toThrow("Some seats are already booked");

    expect(mocks.bookingRepository.save).not.toHaveBeenCalled();
    expect(mocks.seatLockService.releaseSeats).not.toHaveBeenCalled();
  });

  test("throws when failed to acquire seat lock", async () => {
    const mocks = createMock({
      seatLockService: {
        lockSeats: jest.fn().mockResolvedValue(false),
        releaseSeats: jest.fn().mockResolvedValue(),
      },
    });

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "test-show-id",
        seatIds: ["test-seat-id1", "test-seat-id2"],
      })
    ).rejects.toThrow("Failed to acquire seat lock");

    expect(mocks.bookingRepository.save).not.toHaveBeenCalled();
    expect(mocks.seatLockService.releaseSeats).not.toHaveBeenCalled();
  });

  test("throws when seatIds is empty", async () => {
    const mocks = createMock();

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "test-show-id",
        seatIds: [],
      })
    ).rejects.toThrow("At least one seat must be selected");
  });

  test("throws when show not found", async () => {
    const mocks = createMock({
      showRepository: {
        findById: jest.fn().mockResolvedValue(null),
      },
    });

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "invalid-show-id",
        seatIds: ["test-seat-id1"],
      })
    ).rejects.toThrow("Show not found");
  });

  test("throws when invalid seats provided", async () => {
    const mocks = createMock({
      seatRepository: {
        findByIds: jest.fn().mockResolvedValue([{ id: "test-seat-id1" }]),
      },
    });

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "test-show-id",
        seatIds: ["test-seat-id1", "invalid-seat-id"],
      })
    ).rejects.toThrow("One or more selected seats are invalid");
  });

  test("releases lock when payment fails", async () => {
    const mocks = createMock({
      seatRepository: {
        findByIds: jest.fn().mockResolvedValue([{ id: "test-seat-id1" }]),
      },
      paymentService: {
        charge: jest.fn().mockResolvedValue("FAILED"),
      },
    });

    const usecase = new CreateBooking(
      mocks.bookingRepository,
      mocks.showRepository,
      mocks.seatRepository,
      mocks.seatLockService,
      mocks.paymentService
    );

    await expect(
      usecase.execute({
        userId: "test-user-id",
        showId: "test-show-id",
        seatIds: ["test-seat-id1"],
      })
    ).rejects.toThrow("Payment failed");

    expect(mocks.seatLockService.releaseSeats).toHaveBeenCalled();
    expect(mocks.bookingRepository.save).not.toHaveBeenCalled();
  });
});
