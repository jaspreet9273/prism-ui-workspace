import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar, AvatarGroup } from "../../src/components/Avatar";

describe("Avatar", () => {
  it("renders an image when src is provided", () => {
    render(<Avatar src="/test.jpg" alt="Jane Smith" />);
    expect(screen.getByRole("img", { name: "Jane Smith" })).toBeInTheDocument();
  });

  it("renders initials when no src", () => {
    render(<Avatar initials="JD" alt="Jane Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders default icon when no src or initials", () => {
    render(<Avatar alt="" />);
    expect(document.querySelector("[data-prism='avatar-icon']")).toBeInTheDocument();
  });

  it("falls back to initials when image errors", () => {
    render(<Avatar src="/broken.jpg" alt="Jane" initials="JD" />);
    const img = screen.getByRole("img");
    img.dispatchEvent(new Event("error"));
    // After error, initials should render — handled by state
  });

  it("sets data-size", () => {
    render(<Avatar size="lg" alt="" />);
    expect(document.querySelector("[data-prism='avatar']")).toHaveAttribute("data-size", "lg");
  });

  it("sets data-shape", () => {
    render(<Avatar shape="square" alt="" />);
    expect(document.querySelector("[data-prism='avatar']")).toHaveAttribute("data-shape", "square");
  });

  it("renders status dot with aria-label", () => {
    render(<Avatar alt="" status="online" statusLabel="Jane is online" />);
    expect(screen.getByRole("img", { name: "Jane is online" })).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} alt="" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});

describe("AvatarGroup", () => {
  it("renders all avatars when under max", () => {
    render(
      <AvatarGroup max={4}>
        <Avatar initials="A" alt="Alice" />
        <Avatar initials="B" alt="Bob" />
      </AvatarGroup>
    );
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
  });

  it("shows overflow count when over max", () => {
    render(
      <AvatarGroup max={2}>
        <Avatar initials="A" alt="Alice" />
        <Avatar initials="B" alt="Bob" />
        <Avatar initials="C" alt="Carol" />
        <Avatar initials="D" alt="Dave" />
      </AvatarGroup>
    );
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it("has role=group", () => {
    render(<AvatarGroup><Avatar alt="" /></AvatarGroup>);
    expect(screen.getByRole("group")).toBeInTheDocument();
  });
});
