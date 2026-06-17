import { setToken, getToken, removeToken } from "@/lib/auth/token";

const TOKEN_KEY = "auth_token";

beforeEach(() => {
  localStorage.clear();
});

describe("setToken", () => {
  it("stores the token under the auth_token key", () => {
    setToken("abc123");
    expect(localStorage.getItem(TOKEN_KEY)).toBe("abc123");
  });

  it("overwrites a previous token", () => {
    setToken("first");
    setToken("second");
    expect(localStorage.getItem(TOKEN_KEY)).toBe("second");
  });
});

describe("getToken", () => {
  it("returns null when no token is set", () => {
    expect(getToken()).toBeNull();
  });

  it("returns the stored token", () => {
    localStorage.setItem(TOKEN_KEY, "xyz");
    expect(getToken()).toBe("xyz");
  });
});

describe("removeToken", () => {
  it("removes the token from storage", () => {
    localStorage.setItem(TOKEN_KEY, "to-delete");
    removeToken();
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
  });

  it("does not throw when no token exists", () => {
    expect(() => removeToken()).not.toThrow();
  });
});
