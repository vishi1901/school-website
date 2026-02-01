"use client";

import { useRouter, usePathname } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function BackButton() {
    const router = useRouter();
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;
    if (pathname === "/") return null; // Hide on homepage as per request

    return (
        <button
            onClick={() => router.back()}
            style={{
                position: 'fixed',
                bottom: '30px',
                left: '30px',
                backgroundColor: 'white',
                color: '#1A3C6B', // Navy Blue
                border: '1px solid rgba(0,0,0,0.1)',
                borderRadius: '50%',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
                cursor: 'pointer',
                zIndex: 9999, // High z-index but typically below modal overlays
                fontSize: '1.5rem',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
            }}
            aria-label="Go Back"
        >
            <FaArrowLeft />
        </button>
    );
}
