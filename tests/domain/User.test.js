const { User } = require("../../src/domain/User");

describe("User Domain Model", () => {
  test("creates user with valid data", () => {
    const userId = "user-123";
    const name = "John Doe";
    const email = "john@example.com";
    const createdAt = new Date();

    const user = new User(userId, name, email, createdAt);

    expect(user.getId()).toBe(userId);
    expect(user.getName()).toBe(name);
    expect(user.getEmail()).toBe(email);
    expect(user.getCreatedAt()).toBe(createdAt);
  });

  test("throws error when userId is empty", () => {
    expect(() => {
      new User("", "John", "john@example.com", new Date());
    }).toThrow("User ID cannot be empty");
  });

  test("throws error when email is invalid", () => {
    expect(() => {
      new User("user-123", "John", "invalid-email", new Date());
    }).toThrow("Invalid email address");
  });

  test("throws error when email is empty", () => {
    expect(() => {
      new User("user-123", "John", "", new Date());
    }).toThrow("Invalid email address");
  });

  test("throws error when createdAt is missing", () => {
    expect(() => {
      new User("user-123", "John", "john@example.com", null);
    }).toThrow("Creation date is required");
  });

  test("changeEmail updates email with valid email", () => {
    const user = new User("user-123", "John", "john@example.com", new Date());
    user.changeEmail("newemail@example.com");
    expect(user.getEmail()).toBe("newemail@example.com");
  });

  test("changeEmail throws error with invalid email", () => {
    const user = new User("user-123", "John", "john@example.com", new Date());
    expect(() => {
      user.changeEmail("invalid-email");
    }).toThrow("Invalid email address");
  });

  test("changeName updates name", () => {
    const user = new User("user-123", "John", "john@example.com", new Date());
    user.changeName("Jane Doe");
    expect(user.getName()).toBe("Jane Doe");
  });

  test("changeName throws error when name is empty", () => {
    const user = new User("user-123", "John", "john@example.com", new Date());
    expect(() => {
      user.changeName("");
    }).toThrow("Name cannot be empty");
  });
});
