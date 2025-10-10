const { registerSchema, loginSchema } = require("../../validator/user.validation");

describe("User Validation Tests", () => {
  // ✅ Register Validation Tests
  describe("Register Schema", () => {
    it("should pass with valid data", () => {
      const data = { name: "Vijay", email: "vijay@example.com", password: "12345" };
      const { error } = registerSchema.validate(data);
      expect(error).toBeUndefined();
    });

    it("should fail if name is too short", () => {
      const data = { name: "Vi", email: "vijay@example.com", password: "12345" };
      const { error } = registerSchema.validate(data);
      expect(error).toBeDefined();
      expect(error.details[0].message).toMatch(/length must be at least 3 characters/);
    });

    it("should fail if email is invalid", () => {
      const data = { name: "Vijay", email: "invalidEmail", password: "12345" };
      const { error } = registerSchema.validate(data);
      expect(error).toBeDefined();
      expect(error.details[0].message).toMatch(/must be a valid email/);
    });
  });

  // ✅ Login Validation Tests
  describe("Login Schema", () => {
    it("should pass with valid data", () => {
      const data = { email: "vijay@example.com", password: "12345" };
      const { error } = loginSchema.validate(data);
      expect(error).toBeUndefined();
    });

    it("should fail if email is missing", () => {
      const data = { password: "12345" };
      const { error } = loginSchema.validate(data);
      expect(error).toBeDefined();
      expect(error.details[0].message).toMatch(/"email" is required/);
    });

    it("should fail if password is too short", () => {
      const data = { email: "vijay@example.com", password: "12" };
      const { error } = loginSchema.validate(data);
      expect(error).toBeDefined();
      expect(error.details[0].message).toMatch(/length must be at least 3 characters/);
    });
  });
});
