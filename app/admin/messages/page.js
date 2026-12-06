import ContactMessages from "./messages-list";

export const metadata = {
  title: "Messages | Vibes Entertainment",
  robots: { index: false, follow: false },
};

export default function AdminMessagesPage() {
  return <ContactMessages />;
}
