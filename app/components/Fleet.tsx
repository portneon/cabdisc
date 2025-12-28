"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface FleetProps {
    data: any[];
}

export function Fleet({ data }: FleetProps) {
    return (
        <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen">
            <motion.h2
                initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
                className="text-5xl md:text-9xl font-black mb-12 md:mb-24 text-[var(--text-main)] opacity-10 select-none tracking-tighter"
            >
                THE HANGAR
            </motion.h2>

            <div className="space-y-16 md:space-y-32">
                {data.map((car, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                        key={car.id}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center group border-t border-[var(--border-main)] pt-12"
                    >
                        <div className="relative overflow-hidden aspect-video bg-[var(--bg-card)] group-hover:border border-[var(--accent-color)] transition-colors">
                            <div className="absolute top-4 left-4 z-10 font-mono text-[10px] md:text-xs bg-[var(--accent-color)] text-[var(--accent-contrast)] px-2 py-1 font-bold">
                                UNIT {car.id}
                            </div>
                            <img src={car.image} alt={car.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" />
                        </div>

                        <div>
                            <div className="flex justify-between items-start mb-6 md:mb-8">
                                <h3 className="text-3xl md:text-5xl font-bold leading-none tracking-tight text-[var(--text-main)]">{car.name}</h3>
                                <div className="flex flex-col items-end">
                                    <span className="font-mono text-[var(--accent-color)] text-lg md:text-xl">€{car.rate}</span>
                                    <span className="font-mono text-[10px] md:text-xs text-[var(--text-muted)]">PER KM</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-4 font-mono text-xs md:text-sm text-[var(--text-muted)]">
                                {car.specs.map((spec: string) => (
                                    <div key={spec} className="border-b border-[var(--border-main)] py-2 flex justify-between group-hover:border-[var(--border-strong)] transition-colors">
                                        <span className="text-[10px]">SPEC ///</span>
                                        <span className="text-[var(--text-main)]">{spec}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="mt-8 md:mt-12 w-full py-4 border border-[var(--border-strong)] hover:bg-[var(--accent-color)] hover:text-[var(--accent-contrast)] hover:border-[var(--accent-color)] text-[var(--text-main)] transition-all font-mono font-bold flex justify-between px-6 items-center group/btn text-sm md:text-base">
                                <span>INITIATE BOOKING</span>
                                <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
