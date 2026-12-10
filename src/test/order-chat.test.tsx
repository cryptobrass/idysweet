import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OrderChat } from "../components/OrderChat";

function openOrderChat() {
  render(<OrderChat />);
  fireEvent.click(screen.getByRole("button", { name: "Order now with Idysweet" }));
}

describe("Order chat", () => {
  it("creates a WhatsApp message from a specific-item request", () => {
    openOrderChat();

    fireEvent.click(screen.getByRole("button", { name: "Kids' Fashion" }));
    fireEvent.click(screen.getByRole("button", { name: "Girls' Clothes" }));
    fireEvent.click(screen.getByRole("button", { name: "I have something specific in mind." }));
    fireEvent.change(screen.getByLabelText("What are you looking for?"), {
      target: { value: "A pink party dress, size 6" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada" } });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    const checkoutLink = screen.getByRole("link", { name: /Continue on WhatsApp/ });
    const checkoutUrl = new URL(checkoutLink.getAttribute("href") ?? "");

    expect(checkoutUrl.origin + checkoutUrl.pathname).toBe("https://wa.me/2348038667272");
    expect(checkoutUrl.searchParams.get("text")).toContain("My name is Ada.");
    expect(checkoutUrl.searchParams.get("text")).toContain("Kids' Fashion - Girls' Clothes.");
    expect(checkoutUrl.searchParams.get("text")).toContain("A pink party dress, size 6");
  });

  it("links shoppers to the selected collection and supports changing an earlier choice", () => {
    openOrderChat();

    fireEvent.click(screen.getByRole("button", { name: "Ladies' Fashion" }));
    fireEvent.click(screen.getByRole("button", { name: "Go back to the previous choice" }));
    fireEvent.click(screen.getByRole("button", { name: "Men's Fashion" }));
    fireEvent.click(screen.getByRole("button", { name: "Bags & Accessories" }));
    fireEvent.click(screen.getByRole("button", { name: "Send me a shopping link." }));

    expect(screen.getByRole("link", { name: /Browse Bags & Accessories/ })).toHaveAttribute(
      "href",
      "#collection-handbags",
    );
    expect(screen.getByLabelText("Your name")).toBeInTheDocument();
  });
});
