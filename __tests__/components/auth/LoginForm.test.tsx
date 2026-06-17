import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "@/components/auth/LoginForm";
import { login } from "@/lib/api/auth";

jest.mock("@/lib/api/auth", () => ({
  login: jest.fn(),
}));

jest.mock("@/lib/hooks/useAuthGuard", () => ({
  useAuthGuard: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn() }),
  usePathname: () => "/login",
}));

const mockedLogin = login as jest.MockedFunction<typeof login>;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
});

describe("LoginForm", () => {
  it("renders sign-in heading and form fields", () => {
    render(<LoginForm />);

    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("••••••••")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("calls login API and saves token on success", async () => {
    const user = userEvent.setup();
    mockedLogin.mockResolvedValue({ token: "jwt-token" });

    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText("you@example.com"), "a@b.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(mockedLogin).toHaveBeenCalledWith({
        email: "a@b.com",
        password: "password123",
      });
    });

    expect(localStorage.getItem("token")).toBe("jwt-token");
  });

  it("shows error message on login failure", async () => {
    const user = userEvent.setup();
    mockedLogin.mockRejectedValue(new Error("401"));

    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText("you@example.com"), "bad@e.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "wrong");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(screen.getByText("Login failed")).toBeInTheDocument();
    });
  });

  it("shows loading state while submitting", async () => {
    const user = userEvent.setup();
    let resolveLogin: (v: unknown) => void;
    mockedLogin.mockReturnValue(
      new Promise((res) => {
        resolveLogin = res;
      })
    );

    render(<LoginForm />);

    await user.type(screen.getByPlaceholderText("you@example.com"), "a@b.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "p");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(screen.getByRole("button", { name: "Signing in..." })).toBeDisabled();

    resolveLogin!({ token: "t" });

    await waitFor(() => {
      expect(screen.queryByText("Signing in...")).not.toBeInTheDocument();
    });
  });

  it("contains a sign-up prompt", () => {
    render(<LoginForm />);
    expect(screen.getByText("Sign up")).toBeInTheDocument();
  });
});
