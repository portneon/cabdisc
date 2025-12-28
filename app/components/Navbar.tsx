"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Sun, Moon, Menu, X } from 'lucide-react';

interface NavbarProps {
    brandName: string;
    navItems: string[];
    currentPage: string;
    onNavigate: (page: string) => void;
    theme: 'dark' | 'light';
    onToggleTheme: () => void;
    isMobileMenuOpen: boolean;
    onToggleMobileMenu: () => void;
}

export function Navbar({
    brandName,
    navItems,
    currentPage,
    onNavigate,
    theme,
    onToggleTheme,
    isMobileMenuOpen,
    onToggleMobileMenu
}: NavbarProps) {
    return (
        <>
            <nav className="fixed top-0 w-full p-6 md:p-8 flex justify-between items-center z-50 mix-blend-difference text-white">
                <div className="cursor-pointer z-50" onClick={() => onNavigate('HOME')}>
                    <h1 className="text-lg md:text-xl font-bold tracking-tighter leading-none">{brandName}</h1>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-12 font-mono text-xs tracking-widest bg-white/10 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 text-white">
                    {navItems.map((item, i) => (
                        <button
                            key={item}
                            onClick={() => onNavigate(item)}
                            className={`relative hover:text-[var(--accent-color)] transition-colors ${currentPage === item ? 'text-[var(--accent-color)]' : ''}`}
                        >
                            {`0${i} / ${item}`}
                            {currentPage === item && <motion.span layoutId="underline" className="absolute -bottom-2 left-0 w-full h-[1px] bg-[var(--accent-color)]" />}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-4 z-50">
                    <button
                        onClick={onToggleTheme}
                        className="bg-[var(--text-main)] text-[var(--bg-main)] rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        {theme === 'dark' ? <Sun className="w-4 h-4 md:w-5 md:h-5" /> : <Moon className="w-4 h-4 md:w-5 md:h-5" />}
                    </button>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={onToggleMobileMenu}
                        className="md:hidden bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Full Screen Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                        className="fixed inset-0 z-40 bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col justify-center px-8"
                    >
                        <div className="flex flex-col gap-8">
                            {navItems.map((item, i) => (
                                <motion.button
                                    key={item}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + (i * 0.1) }}
                                    onClick={() => onNavigate(item)}
                                    className={`text-5xl font-black text-left tracking-tighter hover:text-[var(--accent-color)] ${currentPage === item ? 'text-[var(--accent-color)]' : ''}`}
                                >
                                    {item}
                                </motion.button>
                            ))}
                        </div>
                        <div className="mt-12 pt-12 border-t border-[var(--border-main)]">
                            <p className="font-mono text-xs text-[var(--text-muted)]">APELDOORN /// SYSTEMS ONLINE</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
