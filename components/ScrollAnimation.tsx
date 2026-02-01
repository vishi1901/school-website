"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ScrollAnimation.module.css";

type AnimationVariant = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleUp";

interface ScrollAnimationProps {
    children: React.ReactNode;
    variant?: AnimationVariant;
    delay?: number; // ms
    className?: string;
    style?: React.CSSProperties;
}

export default function ScrollAnimation({
    children,
    variant = "fadeUp",
    delay = 0,
    className = "",
    style = {}
}: ScrollAnimationProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -50px 0px"
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div
            ref={ref}
            className={`${styles.wrapper} ${styles[variant]} ${isVisible ? styles.visible : ""} ${className}`}
            style={{ transitionDelay: `${delay}ms`, ...style }}
        >
            {children}
        </div>
    );
}
