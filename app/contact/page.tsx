import type { Metadata } from "next";
import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — Book a Free Demo",
  description:
    "Get in touch with Denura Technologies. Book a free demo and discover how Denura can simplify your restaurant operations.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
