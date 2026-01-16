"use client";

import { useEffect, useRef } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathRendererProps {
    formula: string;
    displayMode?: boolean;
}

export default function MathRenderer({ formula, displayMode = false }: MathRendererProps) {
    const containerRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            katex.render(formula, containerRef.current, {
                throwOnError: false,
                displayMode: displayMode,
            });
        }
    }, [formula, displayMode]);

    return <span ref={containerRef} />;
}
