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

                // Adjust reveal logic for a soothing, slow stream. 
                // Only rush if the backlog is extremely large to prevent freezing, 
                // otherwise reveal 1 character at a time.
                const charsToReveal = backlog > 150
                    ? Math.max(1, Math.floor(backlog / 10))
                    : 1;

                setDisplayedContent(content.substring(0, currentIndex + charsToReveal));
            }, 30); // Increased interval delay for a softer, unhurried flow

            return () => clearTimeout(timeout);
        }
    }, [content, displayedContent, isStreaming]);

    return (
        <ReactMarkdown>
            {displayedContent}
        </ReactMarkdown>
    );
}
