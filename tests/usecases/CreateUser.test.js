const { CreateUser } = require("../../src/usecases/CreateUser");

describe("CreateUser use case", () => {
  test("calls repository with name and email", async () => {
    const repo = {
      save: jest.fn().mockResolvedValue(undefined),
      findByEmail: jest.fn().mockResolvedValue(null),
    };

    const usecase = new CreateUser(repo);

    await usecase.execute("Alice", "alice@example.com");

    expect(repo.findByEmail).toHaveBeenCalledWith("alice@example.com");
    expect(repo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        getName: expect.any(Function),
        getEmail: expect.any(Function),
      })
    );
  });

  test("throws error when email already exists", async () => {
    const existingUser = {
      getId: () => "existing-id",
      getEmail: () => "alice@example.com",
    };

    const repo = {
      findByEmail: jest.fn().mockResolvedValue(existingUser),
      save: jest.fn(),
    };

    const usecase = new CreateUser(repo);

    await expect(
      usecase.execute("Alice", "alice@example.com")
    ).rejects.toThrow("User with this email already exists");

    expect(repo.save).not.toHaveBeenCalled();
  });
});
