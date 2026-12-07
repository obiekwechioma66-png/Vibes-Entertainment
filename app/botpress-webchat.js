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
      if (!webchat) throw new Error("Botpress returned no Webchat configuration.");

      window.VdkEdgeWebchat.mount({
        ...webchat,
        mode: "bubble",
        baseUrl: botpressBaseUrl,
        botId: botpressBotId,
      });

      const labelLauncher = () => {
        const launcher = document.querySelector(".vdk-edge-launcher");
        if (!launcher) return false;
        launcher.setAttribute("aria-label", "Ask Vibes Assistant");
        launcher.setAttribute("title", "Ask Vibes Assistant");
        return true;
      };

      if (!labelLauncher()) {
        const observer = new MutationObserver(() => {
          if (labelLauncher()) observer.disconnect();
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    })
    .catch((error) => {
      window.__vibesBotpressMounted = false;
      console.error("Vibes Assistant could not be loaded.", error);
    });
}

export default function BotpressWebchat() {
  return (
    <>
      <link
        rel="stylesheet"
        href={`${botpressBaseUrl}/edge/webchat.css`}
      />
      <Script
        id="vibes-botpress-webchat"
        src={`${botpressBaseUrl}/edge/webchat.js`}
        strategy="afterInteractive"
        onReady={mountBotpressWebchat}
      />
    </>
  );
}
