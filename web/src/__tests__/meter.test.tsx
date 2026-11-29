import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Meter } from "@/components/ui/meter";

describe("Meter", () => {
  it("renders score, max, and 10 rectangular segments", () => {
    render(<Meter label="READINESS" value={62} />);
    expect(screen.getByText("READINESS")).toBeInTheDocument();
    expect(screen.getByText("62")).toBeInTheDocument();
    expect(screen.getByText("/ 100")).toBeInTheDocument();

    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "62");
    expect(bar.children).toHaveLength(10);
  });

  it("clamps out-of-range values between 0 and max", () => {
    render(<Meter value={150} max={100} />);
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("supports custom max and unit", () => {
    render(<Meter value={4} max={5} unit="PTS" />);
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("/ 5 PTS")).toBeInTheDocument();
  });
});
