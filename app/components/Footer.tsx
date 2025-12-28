"use client";

import React from 'react';

interface FooterProps {
    content: any;
}

export function Footer({ content }: FooterProps) {
    return (
        <footer className="py-16 md:py-24 px-4 md:px-8 border-t border-[var(--border-main)] flex flex-col items-center justify-center text-center">
            <h2 className="text-[12vw] font-black leading-none text-[var(--text-main)] opacity-10 hover:text-[var(--accent-color)] hover:opacity-100 transition-all cursor-pointer">
                {content.footerBigText}
            </h2>
            <div className="flex gap-4 md:gap-8 font-mono text-xs md:text-sm mt-8 md:mt-12 text-[var(--text-main)]">
                <a href="#" className="hover:text-[var(--accent-color)]">INSTAGRAM</a>
                <a href="#" className="hover:text-[var(--accent-color)]">WHATSAPP</a>
                <a href="#" className="hover:text-[var(--accent-color)]">EMAIL</a>
            </div>
        </footer>
    );
}
