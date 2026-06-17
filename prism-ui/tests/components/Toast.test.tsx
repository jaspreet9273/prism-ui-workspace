import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "../../src/components/Toast";

afterEach(() => {
  vi.useRealTimers();
});

function ToastButton({
  title = "Test toast",
  variant,
}: {
  title?: string;
  variant?: "success" | "error" | "warning" | "info";
}) {
  const { toast } = useToast();
  return <button onClick={() => toast({ title, variant })}>Show toast</button>;
}

function TestApp(props: {
  title?: string;
  variant?: "success" | "error" | "warning" | "info";
  duration?: number;
}) {
  const { duration = Infinity, ...rest } = props;
  return (
    <ToastProvider duration={duration} container={null}>
      <ToastButton {...rest} />
    </ToastProvider>
  );
}

describe("Toast", () => {
  it("does not render toasts initially", () => {
    render(<TestApp />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("renders a toast on trigger", async () => {
    const user = userEvent.setup();
    render(<TestApp title="Hello world" />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Hello world");
  });

  it("renders toast with title", async () => {
    const user = userEvent.setup();
    render(<TestApp title="File saved" />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(screen.getByText("File saved")).toBeInTheDocument();
  });

  it("has dismiss button", async () => {
    const user = userEvent.setup();
    render(<TestApp title="Dismissable" />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(screen.getByRole("button", { name: "Dismiss notification" })).toBeInTheDocument();
  });

  it("dismisses toast on close button click", async () => {
    const user = userEvent.setup();
    render(<TestApp title="Dismiss me" />);
    await user.click(screen.getByRole("button", { name: "Show toast" }));
    await user.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("auto-dismisses after duration", () => {
    vi.useFakeTimers();

    render(<TestApp title="Auto dismiss" duration={1000} />);

    // Use fireEvent instead of userEvent to avoid async/timer conflicts
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Show toast" }));
    });

    expect(screen.getByRole("alert")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1001);
    });

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("throws when useToast is used outside provider", () => {
    const consoleError = console.error;
    console.error = () => {};
    expect(() => render(<ToastButton />)).toThrow(
      "[PrismUI] useToast must be used inside <ToastProvider>"
    );
    console.error = consoleError;
  });

  it("renders multiple toasts", () => {
    render(<TestApp title="Toast" />);

    // Use fireEvent to avoid userEvent's internal timer dependencies
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Show toast" }));
      fireEvent.click(screen.getByRole("button", { name: "Show toast" }));
    });

    expect(screen.getAllByRole("alert")).toHaveLength(2);
  });
});
