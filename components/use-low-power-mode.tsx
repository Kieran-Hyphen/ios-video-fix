"use client";

import { useState, useEffect } from "react";

export default function UseLowPowerMode({
    el,
    fallbackEl,
}: {
    el: React.ReactNode;
    fallbackEl: React.ReactNode;
}) {
    const [isLowPowerMode, setIsLowPowerMode] = useState<boolean | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;

        // Skip detection on non-iOS devices (where Low Power Mode doesn't affect autoplay)
        const isIOS =
            /iPad|iPhone|iPod/.test(navigator.userAgent) ||
            (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
        if (!isIOS) {
            setIsLowPowerMode(false); // Default to false on non-iOS
            return;
        }

        const testAutoplay = () => {
            return new Promise<boolean>((resolve) => {
                const video = document.createElement("video");
                video.autoplay = true;
                video.playsInline = true;
                video.muted = true;
                video.src =
                    "data:video/mp4;base64,AAAAFGZ0eXBNU05nAAAAAVRjbHNwcmVMb3ZlAAAAAW5vbwAAAB1zb3ZkAAAAAAAAAAAAAAAABERhdGEAAABIAAAAGnBpeGkAAAD6fw0g+////wAAAABJUEhZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABpeGl4AAAA8X0NvYXIAAAABAAAAAQAAAB5waXhpAAAAAAMICAgAAAAXaXBtYQAAAAAAAAACAAEDAYIDAAABqgQAAAEAAAEAAAAAAABI";

                video.addEventListener(
                    "play",
                    () => {
                        resolve(false); // Autoplay succeeded
                        video.remove();
                    },
                    { once: true }
                );

                document.body.appendChild(video);

                video.play().catch(() => {
                    // play() rejected — autoplay likely blocked
                    resolve(true); // Low Power Mode is ON or autoplay is blocked
                    video.remove();
                });

                // Safety timeout just in case 'play' hangs
                setTimeout(() => {
                    resolve(true);
                    video.remove();
                }, 200);
            });
        };

        testAutoplay().then(setIsLowPowerMode);
    }, []);

    if (isLowPowerMode) {
        return fallbackEl;
    } else {
        return el;
    }
}
