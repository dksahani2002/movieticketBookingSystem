const { GetShowsForMovie } = require("../../src/usecases/GetShowsForMovie");

describe("GetShowsForMovie use case", () => {
  test("calls showRepository with movieId and date", async () => {
    const date = new Date("2025-01-01");

    const showDomainStub = {
      getShowId: () => "show-1",
      getScreenId: () => "screen-1",
      getShowDate: () => date,
      getShowTime: () => "10:00",
    };

    const showRepo = {
      findByMovieAndDate: jest.fn().mockResolvedValue([showDomainStub]),
    };

    const usecase = new GetShowsForMovie(showRepo);

    const shows = await usecase.execute("movie1", date);

    expect(showRepo.findByMovieAndDate).toHaveBeenCalledWith("movie1", date);
    expect(shows).toEqual([
      {
        showId: "show-1",
        screenId: "screen-1",
        showDate: date,
        showTime: "10:00",
      },
    ]);
  });
});
