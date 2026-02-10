const { GetMoviesByDate } = require("../../src/usecases/GetMoviesByDate");

describe("GetMoviesByDate use case", () => {
  test("delegates to movieRepository and showRepository", async () => {
    const date = new Date("2025-01-01");

    const showDomainStub = {
      getMovieId: () => "m1",
    };

    const movieDomainStub = {
      getId: () => "m1",
      getTitle: () => "Movie 1",
      getGenre: () => "Drama",
      getDuration: () => 120,
    };

    const movieRepo = {
      findById: jest.fn().mockResolvedValue(movieDomainStub),
    };

    const showRepo = {
      findByDate: jest.fn().mockResolvedValue([showDomainStub]),
    };

    const usecase = new GetMoviesByDate(movieRepo, showRepo);

    const result = await usecase.execute(date);

    expect(showRepo.findByDate).toHaveBeenCalledWith(date);
    expect(movieRepo.findById).toHaveBeenCalledWith("m1");
    expect(result).toEqual([
      {
        id: "m1",
        title: "Movie 1",
        genre: "Drama",
        duration: 120,
      },
    ]);
  });
});
