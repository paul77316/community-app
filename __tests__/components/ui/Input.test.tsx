import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "@/components/ui/Input";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("applies the default className", () => {
    render(<Input data-testid="inp" />);
    const input = screen.getByTestId("inp");
    expect(input).toHaveClass("border", "rounded-lg", "focus:ring-2");
  });

  it("forwards the type prop", () => {
    render(<Input type="password" placeholder="pwd" />);
    expect(screen.getByPlaceholderText("pwd")).toHaveAttribute("type", "password");
  });

  it("accepts user input", async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<Input onChange={handleChange} placeholder="type here" />);

    await user.type(screen.getByPlaceholderText("type here"), "hello");
    expect(handleChange).toHaveBeenCalledTimes(5);
  });
});
