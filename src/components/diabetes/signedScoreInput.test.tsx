// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import SignedScoreInput, { SignedNumberScoreInput } from "./SignedScoreInput";

afterEach(cleanup);
describe("negative score entry", () => {
  it("adds and removes a minus without changing the entered magnitude", () => {
    function Harness() {
      const [value, setValue] = useState("2.5");
      return <SignedScoreInput value={value} onChange={setValue} label="T-score" />;
    }
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle minus sign for T-score" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("-2.5");
    fireEvent.click(screen.getByRole("button", { name: "Toggle minus sign for T-score" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("2.5");
  });
  it("supports minus-first entry in an empty numeric Z-score field", () => {
    function Harness() {
      const [value, setValue] = useState<number | null>(null);
      return <><SignedNumberScoreInput value={value} onChange={setValue} label="Z-score" /><output data-testid="value">{String(value)}</output></>;
    }
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle minus sign for Z-score" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("-");
    expect(screen.getByTestId("value").textContent).toBe("null");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "-2.5" } });
    expect(screen.getByTestId("value").textContent).toBe("-2.5");
  });
});