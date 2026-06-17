import { renderHook } from "@testing-library/react";
import { useAuthGuard } from "@/lib/hooks/useAuthGuard";

const mockReplace = jest.fn();
let mockPathname = "/";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
  usePathname: () => mockPathname,
}));

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
  mockPathname = "/";
});

describe("useAuthGuard", () => {
  it("redirects logged-in users away from /login to /dashboard", () => {
    localStorage.setItem("token", "jwt");
    mockPathname = "/login";

    renderHook(() => useAuthGuard());

    expect(mockReplace).toHaveBeenCalledWith("/dashboard");
  });

  it("redirects unauthenticated users away from /dashboard to /login", () => {
    mockPathname = "/dashboard";

    renderHook(() => useAuthGuard());

    expect(mockReplace).toHaveBeenCalledWith("/login");
  });

  it("does not redirect when on /login without token", () => {
    mockPathname = "/login";

    renderHook(() => useAuthGuard());

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("does not redirect when on /dashboard with token", () => {
    localStorage.setItem("token", "jwt");
    mockPathname = "/dashboard";

    renderHook(() => useAuthGuard());

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it("does not redirect for unrelated paths", () => {
    mockPathname = "/about";

    renderHook(() => useAuthGuard());

    expect(mockReplace).not.toHaveBeenCalled();
  });
});
