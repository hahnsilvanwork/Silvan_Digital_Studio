import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ContactInquiry } from "../../src/components/contact/ContactInquiry";
import { ContactActions } from "../../src/components/contact/ContactActions";
import { ContactPage } from "../../src/features/pages/ContactPage";
import { LanguageSwitcher } from "../../src/components/ui/LanguageSwitcher";
import { renderToStaticMarkup } from "react-dom/server";
import { getServiceReason, createContactVCard } from "../../src/lib/contact-inquiry";
import { getContent } from "../../src/lib/locales";

afterEach(() => window.history.replaceState({}, "", "/"));

describe("public contact context", () => {
  it("accepts only a single known public service id", () => {
    expect(getServiceReason(new URLSearchParams("service=websites&email=private@example.com"))).toBe("websites");
    for (const query of ["", "service=unknown", "service=websites&service=websites", "service=websites&service=presence", "service=__proto__"]) {
      expect(getServiceReason(new URLSearchParams(query))).toBeNull();
    }
  });
  it("hydrates a known reason and prepares only approved public copy", () => {
    window.history.replaceState({}, "", "/contact?service=automation&email=private@example.com");
    render(<ContactInquiry locale="en" />);
    expect(screen.getByRole("combobox")).toHaveValue("automation");
    const direct = within(screen.getByRole("group", { name: "Continue with your enquiry" }));
    const email = direct.getByRole("link", { name: /E-?mail/i }).getAttribute("href")!;
    expect(decodeURIComponent(email)).toContain("Automations");
    expect(decodeURIComponent(email)).not.toContain("private@example.com");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "websites" } });
    expect(decodeURIComponent(direct.getByRole("link", { name: /WhatsApp/ }).getAttribute("href")!)).toContain("Website");
    fireEvent.change(screen.getByRole("combobox", { name: 'What is your enquiry about?' }), { target: { value: "" } });
    expect(decodeURIComponent(direct.getByRole("link", { name: /E-?mail/i }).getAttribute("href")!)).not.toContain("Website");
  });
  it("preserves direct destinations for default callers", () => {
    render(<ContactActions locale="de" />);
    expect(screen.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute("href", "https://wa.me/41789008500");
    expect(screen.getByRole("link", { name: /Telefon/ })).toHaveAttribute("href", "tel:+41789008500");
  });
  it('lets visitors save the actual contact from the contact page without filling in a form', () => {
    render(<ContactPage locale="de" />);
    const link = screen.getByRole('link', { name: 'Silvans Kontaktdaten speichern' });
    expect(link).toHaveAttribute('download', 'silvan-hahn.vcf');
    const data = decodeURIComponent(link.getAttribute('href')!.split(',')[1]);
    expect(data).toBe(createContactVCard(getContent('de').contact));
    expect(within(screen.getByRole('group', { name: 'Direktkontakt' })).getAllByRole('link')[0]).toHaveAttribute('href', 'tel:+41789008500');
  });
  it("exports an importable CRLF vCard using existing name, phone and email", () => {
    const content = getContent("de");
    const card = createContactVCard(content.contact);
    expect(card).toBe(`BEGIN:VCARD\r\nVERSION:4.0\r\nFN:${content.contact.address[0]}\r\nTEL;VALUE=uri:${content.contact.details.phoneHref}\r\nEMAIL:${content.contact.details.email}\r\nEND:VCARD\r\n`);
  });
  it("renders direct actions during static export without reflecting browser query data", () => {
    window.history.replaceState({}, "", "/contact?service=automation&note=secret");
    const markup = renderToStaticMarkup(<ContactPage locale="de" />);
    expect(markup).toContain('href="mailto:kontakt@silvandigital.ch"');
    expect(markup).not.toContain("secret");
    const document = new DOMParser().parseFromString(markup, 'text/html');
    // The form needs JavaScript; without it only the direct channels show.
    expect(document.querySelector('#contact-brief')?.closest('[hidden]')).not.toBeNull();
    expect(document.querySelector('noscript')?.textContent).toContain('JavaScript');
  });
  it("retains only the public reason on language switch and tracks changes", () => {
    window.history.replaceState({}, "", "/contact?service=automation&email=private@example.com");
    const { rerender } = render(<><ContactInquiry locale="de" /><LanguageSwitcher locale="de" currentPath="/contact" /></>);
    expect(screen.getByRole("link", { name: "Englisch" })).toHaveAttribute("href", "/en/contact?service=automation");
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "presence" } });
    expect(window.location.search).toBe("?service=presence");
    expect(screen.getByRole("link", { name: "Englisch" })).toHaveAttribute("href", "/en/contact?service=presence");
    rerender(<LanguageSwitcher locale="de" currentPath="/about" />);
    expect(screen.getByRole("link", { name: "Englisch" })).toHaveAttribute("href", "/en/about");
  });
  it("drops duplicate and unknown service values from the language link", () => {
    window.history.replaceState({}, "", "/contact?service=websites&service=presence");
    render(<LanguageSwitcher locale="de" currentPath="/contact" />);
    expect(screen.getByRole("link", { name: "Englisch" })).toHaveAttribute("href", "/en/contact");
  });
});

