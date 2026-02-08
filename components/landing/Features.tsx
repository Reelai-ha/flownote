
"use client"

import { Mic, Brain, Sparkles, Layout } from "lucide-react"
import { motion } from "framer-motion"

const features = [
    {
        icon: Mic,
        title: "Voice-First Capture",
        description: "Don't type. Just talk. We transcribe and format your thoughts instantly.",
        color: "text-blue-500",
        bg: "bg-blue-100",
    },
    {
        icon: Brain,
        title: "AI Co-Worker",
        description: "Your AI partner organizes your notes, flags unclear points, and suggests structures.",
        color: "text-purple-500",
        bg: "bg-purple-100",
    },
    {
        icon: Layout,
        title: "Adaptive Canvas",
        description: "A single, unified workspace that evolves as you think. No tabs, no mess.",
        color: "text-orange-500",
        bg: "bg-orange-100",
    },
    {
        icon: Sparkles,
        title: "Instant Clarity",
        description: "Turn rambling thoughts into structured essays, study guides, or project plans in seconds.",
        color: "text-green-500",
        bg: "bg-green-100",
    },
]

export function Features() {
    return (
        <section id="features" className="container space-y-16 py-24 md:py-32 mx-auto px-4">
            <div className="mx-auto max-w-[58rem] text-center">
                <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">
                    Designed for flow state.
                </h2>
                <p className="mt-4 text-muted-foreground sm:text-lg">
                    Stop switching tools. FlowNote combines voice recording, transcription, and AI structure into one seamless experience.
                </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
                {features.map((feature, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="group flex flex-col space-y-4 rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1"
                    >
                        <div className={`flex h-12 w-12 items-center justify-center rounded-full ${feature.bg}`}>
                            <feature.icon className={`h-6 w-6 ${feature.color}`} />
                        </div>
                        <h3 className="text-xl font-bold">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
