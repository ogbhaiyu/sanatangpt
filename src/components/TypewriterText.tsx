"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

interface TypewriterTextProps {
    content: string;
    isStreaming?: boolean;
}

export default function TypewriterText({ content, isStreaming }: TypewriterTextProps) {
    const [displayedContent, setDisplayedContent] = useState("");

    useEffect(() => {
        // If it's a historical message (not streaming now), just show everything instantly
        if (!isStreaming) {
            setDisplayedContent(content);
            return;
        }

        // If it's actively streaming, we append characters smoothly.
        // We use a progressive timeout that catches up to the actual content length.
        let currentIndex = displayedContent.length;

        if (currentIndex < content.length) {
            const timeout = setTimeout(() => {
                // Determine how many characters to reveal based on backlog
                const backlog = content.length - currentIndex;
                const charsToReveal = Math.max(1, Math.floor(backlog / 4)); // Reveal in chunks if backlogged

                setDisplayedContent(content.substring(0, currentIndex + charsToReveal));
            }, 15); // Very fast, smooth interval

            return () => clearTimeout(timeout);
        }
    }, [content, displayedContent, isStreaming]);

    return (
        <ReactMarkdown>
            {displayedContent}
        </ReactMarkdown>
    );
}
