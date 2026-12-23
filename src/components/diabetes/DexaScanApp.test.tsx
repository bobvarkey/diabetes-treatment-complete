/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/lib/theme";
import { CollapseAllProvider } from "./shared";
import DexaScanApp from "./DexaScanApp";

function renderApp() {
  return render(
    <ThemeProvider>
      <CollapseAllProvider>
        <DexaScanApp />
      </CollapseAllProvider>
    </ThemeProvider>,
  );
}

describe("DexaScanApp diabetes checker and reference", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("keeps diabetes risk-factor toggles hidden until Diabetes is on", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.queryByRole("button", { name: "Frequent hypoglycemia" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Diabetes" }));
    expect(screen.getByRole("button", { name: "Frequent hypoglycemia" })).toBeTruthy();
    expect(screen.getByText("(New in 2027)")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Substantial or rapid weight loss" })).toBeTruthy();
  });

  it("indicates DXA for an adult with diabetes aged ≥65", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "male" }));
    await user.type(screen.getByLabelText("Age (years)"), "66");
    await user.click(screen.getByRole("button", { name: "Diabetes" }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeTruthy();
    expect(
      screen.getByText("Adult with diabetes aged ≥65 years, regardless of additional risk factors"),
    ).toBeTruthy();
  });

  it("indicates DXA for a postmenopausal woman with diabetes and rapid weight loss", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "female" }));
    await user.type(screen.getByLabelText("Age (years)"), "57");
    await user.click(screen.getByRole("button", { name: "Postmenopausal" }));
    await user.click(screen.getByRole("button", { name: "Diabetes" }));
    await user.click(screen.getByRole("button", { name: "Substantial or rapid weight loss" }));

    expect(screen.getByText("DXA/BMD testing indicated")).toBeTruthy();
    expect(
      screen.getByText(
        "Postmenopausal woman with diabetes: Substantial or rapid weight loss (New in 2027)",
      ),
    ).toBeTruthy();
  });

  it("does not apply the man ≥50 diabetes rule below age 50", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole("button", { name: "male" }));
    await user.type(screen.getByLabelText("Age (years)"), "45");
    await user.click(screen.getByRole("button", { name: "Diabetes" }));
    await user.click(screen.getByRole("button", { name: "Frequent hypoglycemia" }));

    expect(screen.getByText("No current indication")).toBeTruthy();
  });

  it("renders the Adults with diabetes reference subsection verbatim", async () => {
    const user = userEvent.setup();
    renderApp();

    const expandReference = screen
      .getAllByRole("button", { name: /DXA indications reference/i })
      .find(
        (button) => button.getAttribute("aria-controls") === "dexa-indications-reference-panel",
      );
    expect(expandReference).toBeTruthy();
    await user.click(expandReference!);

    const reference = document.getElementById("dexa-indications-reference");
    expect(reference).toBeTruthy();
    expect(screen.getByText("Adults with diabetes")).toBeTruthy();
    expect(
      screen.getByText(
        "Adults with diabetes aged ≥65 years, regardless of additional risk factors.",
      ),
    ).toBeTruthy();
    expect(screen.getByText("OR")).toBeTruthy();
    expect(
      screen.getByText(
        /Postmenopausal women and men aged ≥50 years with diabetes who have a history of fracture in adulthood or any of the following risk factors:/,
      ),
    ).toBeTruthy();
    expect(screen.getByText("New in 2027:")).toBeTruthy();
    expect(screen.getByText(/Substantial or rapid weight loss/)).toBeTruthy();
    expect(screen.getByText("Frequent hypoglycemia")).toBeTruthy();
    expect(screen.getByText("Diabetes duration >10 years")).toBeTruthy();
    expect(screen.getByText("Use of insulin, thiazolidinediones, or sulfonylureas")).toBeTruthy();
    expect(screen.getByText("A1C >8%")).toBeTruthy();
    expect(
      screen.getByText("Peripheral or autonomic neuropathy, retinopathy, or nephropathy"),
    ).toBeTruthy();
    expect(screen.getByText("Frequent falls")).toBeTruthy();
    expect(screen.getByText("Prednisone >2.5 mg/day for ≥3 months")).toBeTruthy();

    expect(screen.getByText("DXA indicated for all women")).toBeTruthy();
    expect(screen.getByText("DXA indicated for all men")).toBeTruthy();
    expect(screen.getByText("Fragility fracture")).toBeTruthy();
  });
});
