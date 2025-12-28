"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ContactProps {
    data: any;
}

export function Contact({ data }: ContactProps) {
    return (
        <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen flex flex-col justify-center">
            <div className="max-w-4xl mx-auto w-full">
                <span className="font-mono text-[var(--accent-color)] text-xs md:text-sm mb-8 block tracking-widest">OPEN CHANNEL ///</span>

                <form className="space-y-12 md:space-y-24">
                    {data.fields.map((label: string, i: number) => (
                        <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="relative group">
                            <label className="absolute -top-6 md:-top-8 left-0 font-mono text-[10px] md:text-xs text-[var(--text-muted)] group-focus-within:text-[var(--accent-color)] transition-colors">{label}</label>
                            <input
                                type="text"
                                placeholder={label === 'TRANSMISSION' ? 'MESSAGE...' : 'ENTER DATA'}
                                className="w-full bg-transparent border-b-2 border-[var(--border-main)] py-3 md:py-4 text-2xl md:text-6xl font-bold focus:outline-none focus:border-[var(--accent-color)] transition-colors placeholder:text-[var(--text-main)]/10 text-[var(--text-main)]"
                            />
                        </motion.div>
                    ))}
                    <motion.button
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                        type="button"
                        className="group bg-[var(--text-main)] text-[var(--bg-main)] px-8 md:px-12 py-6 md:py-8 text-lg md:text-xl font-bold font-mono hover:bg-[var(--accent-color)] hover:text-[var(--accent-contrast)] transition-colors flex items-center gap-4 w-full md:w-auto justify-center"
                    >
                        TRANSMIT DATA
                        <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                </form>
            </div>
        </div>
    );
}
