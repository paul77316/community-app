import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/layout/Navbar";
import { logout } from "@/lib/api/auth";
import { removeToken } from "@/lib/auth/token";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock("@/lib/api/auth", () => ({
  logout: jest.fn().mockResolvedValue({}),
}));

jest.mock("@/lib/auth/token", () => ({
  removeToken: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Navbar", () => {
  it("renders a search input", () => {
    render(<Navbar />);
    expect(
      screen.getByPlaceholderText("Search courts, players...")
    ).toBeInTheDocument();
  });

  it("opens notification dropdown on bell click", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    expect(screen.queryByText("Notifications")).not.toBeInTheDocument();

    const buttons = screen.getAllByRole("button");
    const bellButton = buttons[0];
    await user.click(bellButton);

    expect(screen.getByText("Notifications")).toBeInTheDocument();
    expect(
      screen.getByText("Booking confirmed at Center Court")
    ).toBeInTheDocument();
  });

  it("opens profile dropdown on avatar click", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const avatarButton = screen.getByText("P");
    await user.click(avatarButton);

    expect(screen.getByText("Pickle Pro")).toBeInTheDocument();
    expect(screen.getByText("My Profile")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Log Out")).toBeInTheDocument();
  });

  it("closes notifications when profile is opened", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const buttons = screen.getAllByRole("button");
    await user.click(buttons[0]);
    expect(screen.getByText("Notifications")).toBeInTheDocument();

    await user.click(screen.getByText("P"));
    expect(screen.queryByText("Notifications")).not.toBeInTheDocument();
    expect(screen.getByText("Pickle Pro")).toBeInTheDocument();
  });

  it("calls logout and redirects on Log Out click", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByText("P"));
    await user.click(screen.getByText("Log Out"));

    expect(logout).toHaveBeenCalled();
    expect(removeToken).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/login");
  });
});
