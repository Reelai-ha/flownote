
"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function Hero() {
    return (
        <section className="relative container flex flex-col items-center justify-center space-y-12 py-32 text-center mx-auto px-4 md:py-40 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] bg-blue-100/50 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 h-[300px] w-[300px] bg-purple-100/50 rounded-full blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6 max-w-4xl"
            >
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                    Think aloud. <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Stay in flow.</span>
                </h1>
                <p className="mx-auto max-w-[800px] text-muted-foreground text-xl md:text-2xl leading-relaxed">
                    FlowNote eliminates the friction between thinking and organizing.
                    Just speak, and let AI structure your thoughts in real-time.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex w-full items-center justify-center space-x-2"
            >
                <Button
                    asChild
                    className="h-14 px-8 text-xl font-bold bg-primary text-primary-foreground shadow-xl hover:bg-primary/90 rounded-full"
                >
                    <a href="#pricing">
                        Get Early Access <ArrowRight className="ml-2 h-6 w-6" />
                    </a>
                </Button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-8 text-sm text-muted-foreground flex items-center justify-center gap-2"
            >
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <p>Join 2,000+ students and thinkers on the waitlist.</p>
            </motion.div>
        </section>
    )
}
