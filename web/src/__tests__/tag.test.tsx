import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { confidenceToTagVariant, Tag } from "@/components/ui/tag";

describe("Tag", () => {
  it("renders default uppercase labels for confidence variants", () => {
    render(
      <div>
        <Tag variant="claimed" />
        <Tag variant="quizzed" />
        <Tag variant="proven" />
      </div>
    );

    expect(screen.getByText("CLAIMED")).toBeInTheDocument();
    expect(screen.getByText("QUIZZED")).toBeInTheDocument();
    expect(screen.getByText("PROVEN")).toBeInTheDocument();
  });

  it("renders custom text labels while preserving variant styles", () => {
    render(<Tag variant="proven">PYTHON 3/3</Tag>);
    const el = screen.getByText("PYTHON 3/3");
    expect(el).toHaveClass("bg-accent");
  });

  it("maps confidence strings to tag variants", () => {
    expect(confidenceToTagVariant("claimed")).toBe("claimed");
    expect(confidenceToTagVariant("QUIZZED")).toBe("quizzed");
    expect(confidenceToTagVariant("proven")).toBe("proven");
    expect(confidenceToTagVariant("unknown")).toBe("claimed");
  });
});
