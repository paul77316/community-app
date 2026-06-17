import { render, screen } from "@testing-library/react";
import Card from "@/components/ui/Card";

describe("Card", () => {
  it("renders its children", () => {
    render(<Card><p>Card content</p></Card>);
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("applies styling classes", () => {
    const { container } = render(<Card><span>Inner</span></Card>);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass("bg-white", "rounded-2xl", "shadow-xl");
  });
});
