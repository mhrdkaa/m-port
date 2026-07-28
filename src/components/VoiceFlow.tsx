"use client";

import Script from "next/script";

export default function Voiceflow() {
    return (
        <Script
            src="https://cdn.voiceflow.com/widget-next/bundle.mjs"
            strategy="afterInteractive"
            onLoad={() => {
                window.voiceflow?.chat.load({
                    verify: {
                        projectID: process.env.NEXT_PUBLIC_VOICEFLOW_PROJECT_ID!,
                    },
                    url: "https://general-runtime.voiceflow.com",
                    voice: {
                        url: "https://runtime-api.voiceflow.com",
                    },
                });
            }}
        />
    );
}