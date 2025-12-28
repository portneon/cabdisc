"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

interface RatesProps {
    data: any;
}

export function Rates({ data }: RatesProps) {
    return (
        <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <h2 className="text-5xl md:text-8xl font-bold mb-8 md:mb-12 tracking-tighter leading-[0.9] text-[var(--text-main)]">
                        {data.philosophy.title}<br />
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px var(--text-main)' }}>{data.philosophy.subtitle}</span>
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--text-muted)] leading-relaxed mb-8 md:mb-12 max-w-md">
                        {data.philosophy.description}
                    </p>

                    <div className="space-y-4 md:space-y-8 font-mono">
                        {data.policies.map((policy: any, i: number) => (
                            <div key={i} className="flex gap-4 items-start p-4 border border-[var(--border-main)] bg-[var(--bg-card)]">
                                <Shield className="w-6 h-6 text-[var(--accent-color)] shrink-0" />
                                <div>
                                    <h4 className="font-bold text-base md:text-lg mb-1 text-[var(--text-main)]">{policy.title}</h4>
                                    <p className="text-xs md:text-sm text-[var(--text-muted)]">{policy.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                    className="bg-[var(--bg-card)] p-6 md:p-12 border border-[var(--border-main)] h-fit relative shadow-sm"
                >
                    <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[var(--accent-color)]"></div>
                    <h3 className="font-mono text-[10px] md:text-xs text-[var(--text-muted)] mb-8 border-b border-[var(--border-main)] pb-4 tracking-widest">OFFICIAL TARIFFS 2025</h3>
                    <div className="space-y-6 md:space-y-8 text-[var(--text-main)]">
                        {data.tariffs.map((item: any, i: number) => (
                            <div key={i} className="flex justify-between items-end group">
                                <span className="text-xl md:text-3xl font-bold group-hover:text-[var(--accent-color)] transition-colors">{item.label}</span>
                                <div className="flex-grow border-b border-dashed border-[var(--border-main)] mx-2 md:mx-4 mb-2"></div>
                                <span className="font-mono text-[var(--accent-color)] text-lg md:text-2xl">{item.val}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
