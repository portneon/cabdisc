"use client";

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MoveRight, Minus, Plus } from 'lucide-react';

interface HeroProps {
    content: any;
    fleetData: any[];
    onNavigate: (page: string) => void;
}

export function Hero({ content, fleetData, onNavigate }: HeroProps) {
    const [distance, setDistance] = useState(15);
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const estimatedPrice = (distance * 2.40 + 4).toFixed(2);
    const [activeCar, setActiveCar] = useState(0);

    return (
        <div className="min-h-screen">
            {/* HERO SECTION */}
            <section className="relative h-screen flex flex-col justify-center items-center px-4 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                    <motion.div style={{ y }} className="whitespace-nowrap">
                        <h1 className="text-[20vw] font-black text-transparent opacity-10 leading-none" style={{ WebkitTextStroke: '1px var(--text-main)' }}>
                            {content.heroTitle}
                        </h1>
                    </motion.div>
                </div>

                <div className="z-10 w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 items-end pt-20 md:pt-0">
                    <div className="md:col-span-7 pb-4 md:pb-12">
                        <motion.h2
                            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-5xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-6 md:mb-8 text-[var(--text-main)]"
                        >
                            {content.heroHeadline}<br />
                            <span className="text-[var(--accent-color)] italic pr-4">{content.heroHeadlineHighlight}</span>
                        </motion.h2>
                        <div className="flex gap-4 items-center">
                            <div className="h-[1px] w-8 md:w-12 bg-[var(--text-main)] opacity-30"></div>
                            <p className="font-mono text-xs md:text-sm text-[var(--text-muted)] max-w-xs">{content.heroSub}</p>
                        </div>
                    </div>

                    {/* Calculator Widget */}
                    <div className="md:col-span-5 relative w-full">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}
                            className="bg-[var(--bg-card)] border border-[var(--border-main)] p-6 md:p-10 backdrop-blur-md shadow-lg"
                        >
                            <div className="mb-6 md:mb-8">
                                <div className="flex justify-between font-mono text-[10px] md:text-xs text-[var(--text-muted)] mb-4">
                                    <span>DISTANCE (KM)</span>
                                    <span>{distance > 50 ? 'AIRPORT ZONE' : 'CITY ZONE'}</span>
                                </div>
                                <input
                                    type="range" min="1" max="150" value={distance} onChange={(e) => setDistance(parseInt(e.target.value))}
                                    className="w-full h-4 md:h-2 bg-[var(--border-strong)] rounded-lg appearance-none cursor-pointer accent-[var(--accent-color)] hover:accent-[var(--text-main)] transition-all"
                                />
                                <div className="mt-4 flex justify-between items-end">
                                    <span className="text-5xl md:text-6xl font-bold text-[var(--text-main)]">{distance}</span>
                                    <span className="text-lg md:text-xl text-[var(--text-muted)] mb-2">km</span>
                                </div>
                            </div>
                            <div className="border-t border-dashed border-[var(--border-main)] my-4 md:my-6"></div>
                            <div className="flex justify-between items-end mb-6">
                                <div>
                                    <div className="font-mono text-[10px] md:text-xs text-[var(--text-muted)] mb-1">ESTIMATED FARE</div>
                                    <div className="text-3xl md:text-4xl font-bold text-[var(--accent-color)]">€{estimatedPrice}</div>
                                </div>
                                <button className="bg-[var(--text-main)] text-[var(--bg-main)] px-4 md:px-6 py-3 font-bold font-mono text-xs md:text-sm hover:bg-[var(--accent-color)] hover:text-[var(--accent-contrast)] transition-colors flex items-center gap-2">
                                    BOOK NOW <ArrowUpRight className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="text-[10px] text-[var(--text-muted)] font-mono text-center">*INCLUDES VAT & BAGGAGE HANDLING</div>
                        </motion.div>
                        <div className="absolute -z-10 -top-4 -right-4 w-full h-full border border-[var(--accent-color)] opacity-30"></div>
                    </div>
                </div>
            </section>

            {/* HOME FLEET SCROLL */}
            <section className="py-16 md:py-24 border-t border-[var(--border-main)] overflow-hidden">
                <div className="px-4 md:px-8 mb-8 md:mb-12 flex items-end justify-between">
                    <h3 className="text-3xl md:text-4xl font-bold text-[var(--text-main)]">THE ARMORY</h3>
                    <div className="hidden md:flex gap-2">
                        <button className="p-4 border border-[var(--border-main)] rounded-full hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] transition-colors text-[var(--text-main)]"><Minus className="w-4 h-4" /></button>
                        <button className="p-4 border border-[var(--border-main)] rounded-full hover:bg-[var(--text-main)] hover:text-[var(--bg-main)] transition-colors text-[var(--text-main)]"><Plus className="w-4 h-4" /></button>
                    </div>
                </div>
                <div className="flex gap-4 md:gap-8 px-4 md:px-8 overflow-x-auto pb-8 scrollbar-hide">
                    {fleetData.map((car: any, index: number) => (
                        <div
                            key={index} onClick={() => setActiveCar(index)}
                            className={`min-w-[280px] md:min-w-[400px] cursor-pointer transition-all duration-500 ${activeCar === index ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
                        >
                            <div className="relative aspect-[4/3] mb-4 md:mb-6 overflow-hidden bg-[var(--bg-card)]">
                                <img src={car.image} alt={car.name} className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" />
                                {activeCar === index && (
                                    <div className="absolute top-4 right-4 bg-[var(--accent-color)] text-[var(--accent-contrast)] font-mono text-xs px-2 py-1 font-bold">SELECTED</div>
                                )}
                            </div>
                            <div className="flex justify-between items-end border-b border-[var(--border-strong)] pb-4 mb-4">
                                <h4 className="text-xl md:text-2xl font-bold max-w-[150px] leading-tight text-[var(--text-main)]">{car.name}</h4>
                                <span className="font-mono text-[var(--accent-color)]">€{car.rate}/km</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* DATA MINING SECTION */}
            <section className="py-24 px-8 grid grid-cols-1 md:grid-cols-2 gap-24 items-center border-t border-[var(--border-main)]">
                <div>
                    <h3 className="text-8xl font-black text-[var(--text-main)] opacity-5 absolute -z-10 select-none">DATA</h3>
                    <h3 className="text-5xl font-bold mb-8 leading-tight text-[var(--text-main)]">
                        ALGORITHMIC<br />
                        PUNCTUALITY.
                    </h3>
                    <p className="text-[var(--text-muted)] text-lg leading-relaxed max-w-md mb-8">
                        We don't guess traffic. We analyze it. Our dispatch system integrates real-time municipal traffic data.
                    </p>

                    <button onClick={() => onNavigate('RATES')} className="inline-flex items-center gap-4 text-[var(--accent-color)] font-mono hover:gap-6 transition-all">
                        READ THE PROTOCOL <MoveRight />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[var(--bg-card)] p-8 border-l-2 border-[var(--accent-color)] shadow-sm">
                        <div className="text-4xl font-bold mb-2 text-[var(--text-main)]">99.8%</div>
                        <div className="font-mono text-xs text-[var(--text-muted)]">ON-TIME ARRIVAL</div>
                    </div>
                    <div className="bg-[var(--bg-card)] p-8 border-l-2 border-[var(--border-main)] hover:border-[var(--text-main)] transition-colors shadow-sm">
                        <div className="text-4xl font-bold mb-2 text-[var(--text-main)]">0%</div>
                        <div className="font-mono text-xs text-[var(--text-muted)]">HIDDEN SURCHARGES</div>
                    </div>
                    <div className="bg-[var(--bg-card)] p-8 border-l-2 border-[var(--border-main)] hover:border-[var(--text-main)] transition-colors col-span-2 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <div className="text-2xl font-bold text-[var(--text-main)]">LIVE TRACKING</div>
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                        </div>
                        <div className="h-1 w-full bg-[var(--border-main)] rounded-full overflow-hidden">
                            <div className="h-full bg-[var(--accent-color)] w-3/4 animate-pulse" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
