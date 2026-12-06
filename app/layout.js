import "@fontsource-variable/dm-sans";
import "@fontsource-variable/syne";
import "./globals.css";
import BotpressWebchat from "./botpress-webchat";
import SiteIntro from "./site-intro";

export const metadata = {
  title: "Vibes Entertainment | DJ & MC for Your Event",
  description:
    "DJ and MC for weddings, birthdays and parties in Uselu, Benin City.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css"
        />
      </head>
      <body>
        <SiteIntro />
        {children}
        <BotpressWebchat />
      </body>
    </html>
  );
}
