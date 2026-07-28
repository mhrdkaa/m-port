"use client";

import { useEffect } from "react";
import Script from "next/script";

export default function Voiceflow() {
    useEffect(() => {
        if (!window.voiceflow) return;

        window.voiceflow.chat.load({
            verify: {
                projectID: process.env.NEXT_PUBLIC_VOICEFLOW_PROJECT_ID,
            },
            url: "https://general-runtime.voiceflow.com",
        });
    }, []);

    return (
        <Script
            src="https://cdn.voiceflow.com/widget-next/bundle.mjs"
            strategy="lazyOnload"
        />
    );
}