import { render, screen } from "@testing-library/react";
import Sidebar from "@/components/layout/Sidebar";

let mockPathname = "/user/home";

jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

jest.mock("next/link", () => {
  return function MockLink({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    className?: string;
  }) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  };
});

beforeEach(() => {
  mockPathname = "/user/home";
});

describe("Sidebar", () => {
  it("renders the brand name", () => {
    render(<Sidebar />);
    expect(screen.getByText("PicklePlace")).toBeInTheDocument();
  });

  it("renders all navigation items", () => {
    render(<Sidebar />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Bookings")).toBeInTheDocument();
    expect(screen.getByText("Courts")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  it("renders the New Booking button", () => {
    render(<Sidebar />);
    expect(screen.getByText("New Booking")).toBeInTheDocument();
  });

  it("highlights the active link based on pathname", () => {
    mockPathname = "/user/my-bookings";
    render(<Sidebar />);
    const bookingsLink = screen.getByText("Bookings").closest("a");
    expect(bookingsLink).toHaveClass("text-cyan-400");
  });

  it("links to the correct hrefs", () => {
    render(<Sidebar />);
    expect(screen.getByText("Home").closest("a")).toHaveAttribute(
      "href",
      "/user/home"
    );
    expect(screen.getByText("Courts").closest("a")).toHaveAttribute(
      "href",
      "/user/bookings"
    );
  });
});
