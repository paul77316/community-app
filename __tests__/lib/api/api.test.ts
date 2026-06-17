/* eslint-disable @typescript-eslint/no-require-imports */
beforeEach(() => {
  jest.resetModules();
  localStorage.clear();
});

describe("api axios instance", () => {
  it("creates an axios instance with the correct baseURL and headers", () => {
    process.env.NEXT_PUBLIC_API_URL = "https://example.com";

    const mockCreate = jest.fn(() => ({
      interceptors: {
        request: { use: jest.fn() },
        response: { use: jest.fn() },
      },
    }));

    jest.doMock("axios", () => ({
      __esModule: true,
      default: { create: mockCreate },
    }));

    require("@/lib/api");

    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: "https://example.com/api",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
  });

  it("registers a request interceptor", () => {
    process.env.NEXT_PUBLIC_API_URL = "https://example.com";
    const mockUse = jest.fn();
    const mockCreate = jest.fn(() => ({
      interceptors: {
        request: { use: mockUse },
        response: { use: jest.fn() },
      },
    }));

    jest.doMock("axios", () => ({
      __esModule: true,
      default: { create: mockCreate },
    }));

    require("@/lib/api");

    expect(mockUse).toHaveBeenCalledTimes(1);
    expect(typeof mockUse.mock.calls[0][0]).toBe("function");
  });

  it("interceptor adds Authorization header when token exists", () => {
    process.env.NEXT_PUBLIC_API_URL = "https://example.com";
    const mockUse = jest.fn();
    jest.doMock("axios", () => ({
      __esModule: true,
      default: {
        create: jest.fn(() => ({
          interceptors: {
            request: { use: mockUse },
            response: { use: jest.fn() },
          },
        })),
      },
    }));

    require("@/lib/api");

    const interceptorFn = mockUse.mock.calls[0][0];
    localStorage.setItem("token", "my-jwt");

    const config = { headers: {} as Record<string, string> };
    const result = interceptorFn(config);

    expect(result.headers.Authorization).toBe("Bearer my-jwt");
  });

  it("interceptor does not add Authorization header when no token", () => {
    process.env.NEXT_PUBLIC_API_URL = "https://example.com";
    const mockUse = jest.fn();
    jest.doMock("axios", () => ({
      __esModule: true,
      default: {
        create: jest.fn(() => ({
          interceptors: {
            request: { use: mockUse },
            response: { use: jest.fn() },
          },
        })),
      },
    }));

    require("@/lib/api");

    const interceptorFn = mockUse.mock.calls[0][0];

    const config = { headers: {} as Record<string, string> };
    const result = interceptorFn(config);

    expect(result.headers.Authorization).toBeUndefined();
  });
});
