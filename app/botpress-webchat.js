"use client";

import Script from "next/script";

const botpressBaseUrl = "https://vdk-viber-runtime-prod.bot.botpress.host";
const botpressBotId = "e9d565d8-1d1d-407c-a343-0cb9cb886f35";
const botpressConfigUrl = `${botpressBaseUrl}/edge/bots/${botpressBotId}/config`;

function mountBotpressWebchat() {
  if (window.__vibesBotpressMounted || !window.VdkEdgeWebchat) return;

  window.__vibesBotpressMounted = true;
  fetch(botpressConfigUrl)
    .then((response) => {
      if (!response.ok) throw new Error(`Botpress config request failed (${response.status})`);
      return response.json();
    })
    .then(({ webchat }) => {
      window.VdkEdgeWebchat.mount({
        ...webchat,
        mode: "bubble",
        baseUrl: botpressBaseUrl,
        botId: botpressBotId,
      });
    })
    .catch((error) => {
      window.__vibesBotpressMounted = false;
      console.error("Vibes Assistant could not be loaded.", error);
    });
}

export default function BotpressWebchat() {
  return (
    <Script
      id="vibes-botpress-webchat"
      src={`${botpressBaseUrl}/edge/webchat.js`}
      strategy="afterInteractive"
      onReady={mountBotpressWebchat}
    />
  );
}
