import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BulkScrapForm } from "@/components/forms/BulkScrapForm";
import { LAST_ENQUIRY_KEY } from "@/lib/leads/channel";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

let now = 1_800_000_000_000;

beforeEach(() => {
  push.mockReset();
  now = 1_800_000_000_000;
  vi.spyOn(Date, "now").mockImplementation(() => now);
});

const submit = () => screen.getByRole("button", { name: /send on whatsapp/i });

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("checkbox", { name: "Iron / Steel" }));
  await user.click(screen.getByRole("checkbox", { name: "Copper / Brass" }));
  await user.type(screen.getByLabelText(/your name/i), "Ravi Kumar");
  await user.type(screen.getByLabelText(/mobile number/i), "98765 43210");
  await user.type(screen.getByLabelText(/your area/i), "Dadar West");
  now += 30_000; // a human takes a while to fill the form
}

describe("BulkScrapForm (simple)", () => {
  it("only asks for what is needed — no email, company or date", () => {
    render(<BulkScrapForm />);
    expect(screen.queryByLabelText(/email/i)).toBeNull();
    expect(screen.getByLabelText(/mobile number/i)).toHaveAttribute("type", "tel");
    expect(screen.queryByLabelText(/company/i)).toBeNull();
    expect(screen.queryByLabelText(/date/i)).toBeNull();
    expect(screen.queryByRole("combobox")).toBeNull();
    expect(screen.getAllByRole("checkbox")).toHaveLength(11);
  });

  it("shows plain-language errors and does not open WhatsApp", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup();
    render(<BulkScrapForm />);

    await user.click(submit());

    expect(screen.getByRole("alert")).toHaveTextContent(/fields need attention/i);
    expect(screen.getByText("Tap at least one thing you want to sell.")).toBeInTheDocument();
    expect(screen.getByText("Please write your mobile number.")).toBeInTheDocument();
    expect(screen.getByLabelText(/mobile number/i)).toHaveAttribute("aria-invalid", "true");
    expect(open).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });

  it("clears the scrap-type error as soon as a chip is tapped", async () => {
    vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup();
    render(<BulkScrapForm />);
    await user.click(submit());
    expect(screen.getByText("Tap at least one thing you want to sell.")).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Plastic" }));
    expect(screen.queryByText("Tap at least one thing you want to sell.")).toBeNull();
  });

  it("pre-selects the chip for the page's material", () => {
    render(<BulkScrapForm defaults={{ scrapCategory: "cardboard" }} />);
    expect(screen.getByRole("checkbox", { name: "Raddi / Paper / Carton" })).toBeChecked();
  });

  it("opens WhatsApp with a prefilled enquiry and goes to the thank-you page", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup();
    render(<BulkScrapForm context="Copper Scrap" />);
    await fillValid(user);

    await user.click(submit());

    expect(open).toHaveBeenCalledTimes(1);
    const url = String(open.mock.calls[0][0]);
    expect(url.startsWith("https://wa.me/919821816308?text=")).toBe(true);
    const text = decodeURIComponent(url.split("?text=")[1]);
    expect(text).toContain("*Name:* Ravi Kumar");
    expect(text).toContain("*Mobile:* 9876543210");
    expect(text).toContain("*Scrap:* Iron / Steel, Copper / Brass");
    expect(text).toContain("*Area:* Dadar West");
    expect(text).toMatch(/Ref: SHM-\d{6}-[A-Z0-9]{4}/);
    expect(push).toHaveBeenCalledWith("/thank-you");

    const stored = JSON.parse(window.sessionStorage.getItem(LAST_ENQUIRY_KEY) ?? "{}");
    expect(stored.url).toBe(url);
  });

  it("does not open WhatsApp twice for the same enquiry", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup();
    const { unmount } = render(<BulkScrapForm />);
    await fillValid(user);
    await user.click(submit());
    unmount();

    render(<BulkScrapForm />);
    await fillValid(user);
    await user.click(submit());

    expect(open).toHaveBeenCalledTimes(1);
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/already prepared this enquiry/i);
    expect(within(status).getByRole("link", { name: /open whatsapp again/i })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/919821816308"),
    );
  });

  it("silently ignores submissions that fill the honeypot", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const user = userEvent.setup();
    const { container } = render(<BulkScrapForm />);
    await fillValid(user);
    container.querySelector<HTMLInputElement>('input[name="company_website"]')!.value = "http://spam.example";
    await user.click(submit());
    expect(open).not.toHaveBeenCalled();
    expect(push).not.toHaveBeenCalled();
  });
});
