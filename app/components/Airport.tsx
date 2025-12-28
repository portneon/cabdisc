"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MoveRight } from 'lucide-react';

interface AirportProps {
    data: any[];
}

export function Airport({ data }: AirportProps) {
    return (
        <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="font-mono text-[var(--accent-color)] text-[10px] md:text-xs tracking-widest">LIVE FEED /// FIXED RATES</span>
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bold leading-none tracking-tight text-[var(--text-main)]">
                        FLIGHT<br />CONNECTIONS
                    </h2>
                </div>
            </motion.div>

            <div className="border-t-2 border-[var(--text-main)] overflow-x-auto">
                <div className="min-w-[600px] md:min-w-0 grid grid-cols-12 gap-4 py-4 font-mono text-[10px] md:text-xs text-[var(--text-muted)] uppercase tracking-widest border-b border-[var(--border-main)] px-2">
                    <div className="col-span-2">IATA</div>
                    <div className="col-span-6">DESTINATION</div>
                    <div className="col-span-2 text-right">EST. TIME</div>
                    <div className="col-span-2 text-right">FIXED RATE</div>
                </div>

                {data.map((apt: any, i: number) => (
                    <motion.div
                        key={apt.code}
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                        className="min-w-[600px] md:min-w-0 grid grid-cols-12 gap-4 py-6 md:py-8 border-b border-[var(--border-main)] hover:bg-[var(--bg-card)] transition-colors cursor-pointer group items-center px-2"
                    >
                        <div className="col-span-2 text-xl md:text-2xl font-bold text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors font-mono">{apt.code}</div>
                        <div className="col-span-6 text-lg md:text-3xl font-bold text-[var(--text-main)]">{apt.name}</div>
                        <div className="col-span-2 text-right font-mono text-[var(--text-muted)] text-sm">{apt.time}</div>
                        <div className="col-span-2 text-right font-mono text-[var(--accent-color)] text-lg md:text-xl group-hover:scale-110 transition-transform origin-right">{apt.price}</div>
                    </motion.div>
                ))}
            </div>
            <p className="md:hidden text-[var(--text-muted)] text-[10px] font-mono mt-4 flex items-center gap-2">
                <MoveRight className="w-3 h-3" /> SCROLL HORIZONTALLY TO VIEW DATA
            </p>
        </div>
    );
}
