import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../../src/components/Button";

describe("Button", () => {
  // ── Rendering ───────────────────────────────────────────────────────────

  it("renders a native button element by default", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("renders as an anchor when as='a'", () => {
    render(
      <Button as="a" href="/about">
        About
      </Button>
    );
    const link = screen.getByRole("link", { name: "About" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/about");
  });

  it("renders children inside a label span", () => {
    render(<Button>Save</Button>);
    expect(screen.getByText("Save")).toBeInTheDocument();
  });

  // ── Data attributes ─────────────────────────────────────────────────────

  it("sets data-variant attribute", () => {
    render(<Button variant="outline">Outline</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("data-variant", "outline");
  });

  it("sets data-size attribute", () => {
    render(<Button size="lg">Large</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("data-size", "lg");
  });

  it("defaults to variant=solid and size=md", () => {
    render(<Button>Default</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("data-variant", "solid");
    expect(btn).toHaveAttribute("data-size", "md");
  });

  // ── Disabled state ───────────────────────────────────────────────────────

  it("is disabled when disabled prop is true", () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>
    );
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ── Loading state ────────────────────────────────────────────────────────

  it("sets aria-busy when loading", () => {
    render(<Button isLoading>Submit</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-busy", "true");
  });

  it("sets aria-label to loadingLabel when loading", () => {
    render(
      <Button isLoading loadingLabel="Saving…">
        Save
      </Button>
    );
    expect(screen.getByRole("button", { name: "Saving…" })).toBeInTheDocument();
  });

  it("shows loadingLabel as button text when loading", () => {
    render(
      <Button isLoading loadingLabel="Please wait">
        Save
      </Button>
    );
    expect(screen.getByText("Please wait")).toBeInTheDocument();
  });

  it("is disabled when loading", () => {
    render(<Button isLoading>Submit</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("does not call onClick when loading", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button isLoading onClick={handleClick}>
        Submit
      </Button>
    );
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  // ── Icons ────────────────────────────────────────────────────────────────

  it("renders leftIcon with aria-hidden", () => {
    render(<Button leftIcon={<span data-testid="icon" />}>Save</Button>);
    const iconWrapper = screen.getByTestId("icon").parentElement;
    expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
  });

  it("renders rightIcon with aria-hidden", () => {
    render(<Button rightIcon={<span data-testid="icon-right" />}>Next</Button>);
    const iconWrapper = screen.getByTestId("icon-right").parentElement;
    expect(iconWrapper).toHaveAttribute("aria-hidden", "true");
  });

  it("hides icons when loading", () => {
    render(
      <Button isLoading leftIcon={<span data-testid="icon" />}>
        Save
      </Button>
    );
    expect(screen.queryByTestId("icon")).not.toBeInTheDocument();
  });

  // ── Keyboard interaction ─────────────────────────────────────────────────

  it("fires onClick on Enter key press", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Press Enter</Button>);
    screen.getByRole("button").focus();
    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("fires onClick on Space key press", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Press Space</Button>);
    screen.getByRole("button").focus();
    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it("is reachable via Tab key", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <span tabIndex={0}>Before</span>
        <Button>Target</Button>
      </div>
    );
    screen.getByText("Before").focus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Target" })).toHaveFocus();
  });

  // ── Ref forwarding ───────────────────────────────────────────────────────

  it("forwards ref to the underlying element", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref test</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
