"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MessageCircle } from "lucide-react";

const injectScriptUrl = "https://cdn.botpress.cloud/webchat/v3.3/inject.js";
const configScriptUrl = process.env.NEXT_PUBLIC_BOTPRESS_CONFIG_URL;

function isBotpressConfigUrl(value) {
  if (!value) return false;

  try {
    return new URL(value).origin === "https://files.bpcontent.cloud";
  } catch {
    return false;
  }
}

function loadBotpressConfig(onInitialized) {
  if (!isBotpressConfigUrl(configScriptUrl) || !window.botpress) return;
  if (document.getElementById("vibes-botpress-config")) {
    onInitialized();
    return;
  }

  window.botpress.on("webchat:initialized", onInitialized);

  const script = document.createElement("script");
  script.id = "vibes-botpress-config";
  script.src = configScriptUrl;
  script.async = true;
  document.body.appendChild(script);
}

export default function BotpressWebchat() {
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  if (pathname?.startsWith("/admin") || !isBotpressConfigUrl(configScriptUrl)) {
    return null;
  }

  return (
    <>
      <Script
        id="vibes-botpress-inject"
        src={injectScriptUrl}
        strategy="lazyOnload"
        onReady={() => loadBotpressConfig(() => setIsReady(true))}
      />
      <button
        id="bp-toggle-chat"
        className="vibes-assistant-toggle"
        type="button"
        aria-label="Ask Vibes Assistant"
        disabled={!isReady}
        aria-disabled={!isReady}
      >
        <MessageCircle size={21} strokeWidth={1.8} aria-hidden="true" />
        <span>Ask Vibes Assistant</span>
      </button>
    </>
  );
}
