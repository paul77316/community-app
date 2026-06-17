import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "@/lib/context/AuthContext";
import { me } from "@/lib/api/auth";

jest.mock("@/lib/api/auth", () => ({
  me: jest.fn(),
}));

const mockedMe = me as jest.MockedFunction<typeof me>;

beforeEach(() => {
  jest.clearAllMocks();
  localStorage.clear();
});

function TestConsumer() {
  const { user, loading, logout } = useAuth();
  if (loading) return <p>Loading...</p>;
  return (
    <div>
      <p>{user ? `Hello ${user.name}` : "No user"}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe("AuthProvider", () => {
  it("shows loading state then resolves to no user when token is absent", async () => {
    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("No user")).toBeInTheDocument();
    });
  });

  it("fetches user profile when token exists", async () => {
    localStorage.setItem("token", "valid-jwt");
    mockedMe.mockResolvedValue({ id: 1, name: "Alice", email: "a@b.com" });

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Hello Alice")).toBeInTheDocument();
    });
    expect(mockedMe).toHaveBeenCalledTimes(1);
  });

  it("clears token and sets user to null when me() rejects", async () => {
    localStorage.setItem("token", "expired-jwt");
    mockedMe.mockRejectedValue(new Error("401"));

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("No user")).toBeInTheDocument();
    });
    expect(localStorage.getItem("token")).toBeNull();
  });

  it("logout clears token and sets user to null", async () => {
    localStorage.setItem("token", "jwt");
    mockedMe.mockResolvedValue({ id: 1, name: "Bob", email: "b@b.com" });

    const user = userEvent.setup();

    render(
      <AuthProvider>
        <TestConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByText("Hello Bob")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Logout" }));

    expect(localStorage.getItem("token")).toBeNull();
    // After logout, user should be null (shown as "No user")
    expect(screen.getByText("No user")).toBeInTheDocument();
  });
});

describe("useAuth", () => {
  it("throws when used outside AuthProvider", () => {
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<TestConsumer />)).toThrow(
      "useAuth must be used within AuthProvider"
    );

    spy.mockRestore();
  });
});
