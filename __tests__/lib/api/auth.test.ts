import api from "@/lib/api";
import { login, logout, me } from "@/lib/api/auth";

jest.mock("@/lib/api", () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    get: jest.fn(),
  },
}));

const mockedApi = api as jest.Mocked<typeof api>;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
});

describe("login", () => {
  it("posts credentials to /login and returns response data", async () => {
    const mockData = { token: "jwt-123", user: { id: 1 } };
    mockedApi.post.mockResolvedValue({ data: mockData });

    const result = await login({ email: "a@b.com", password: "pass" });

    expect(mockedApi.post).toHaveBeenCalledWith("/login", {
      email: "a@b.com",
      password: "pass",
    });
    expect(result).toEqual(mockData);
  });

  it("propagates API errors", async () => {
    mockedApi.post.mockRejectedValue(new Error("Network Error"));

    await expect(login({ email: "a@b.com", password: "bad" })).rejects.toThrow(
      "Network Error"
    );
  });
});

describe("logout", () => {
  it("posts to /logout and clears localStorage", async () => {
    localStorage.setItem("token", "jwt");
    localStorage.setItem("user", '{"id":1}');
    mockedApi.post.mockResolvedValue({ data: { message: "ok" } });

    const result = await logout();

    expect(mockedApi.post).toHaveBeenCalledWith("/logout");
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
    expect(result).toEqual({ message: "ok" });
  });

  it("clears localStorage even when API call fails", async () => {
    localStorage.setItem("token", "jwt");
    localStorage.setItem("user", '{"id":1}');
    mockedApi.post.mockRejectedValue(new Error("500"));

    await expect(logout()).rejects.toThrow("500");

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("user")).toBeNull();
  });
});

describe("me", () => {
  it("fetches the user profile from /profile", async () => {
    const user = { id: 1, name: "Test", email: "t@t.com" };
    mockedApi.get.mockResolvedValue({ data: user });

    const result = await me();

    expect(mockedApi.get).toHaveBeenCalledWith("/profile");
    expect(result).toEqual(user);
  });
});
