import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import App from "./App";

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.restoreAllMocks();
});

describe("Machine assistance console", () => {
  it("explains the safety boundary and does not invent an event before one is submitted", () => {
    render(<App />);
    expect(screen.getByText("Human review required")).toBeInTheDocument();
    expect(screen.getByText("No event analyzed")).toBeInTheDocument();
    expect(screen.getByText(/not real FactoryPulse detections/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit event & analyze/i })).toBeDisabled();
  });
});
