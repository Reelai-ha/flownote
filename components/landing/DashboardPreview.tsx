
"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function DashboardPreview() {
    return (
        <section className="container mx-auto px-4 py-8 md:py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border bg-background shadow-2xl"
            >
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative aspect-video w-full"
                >
                    <Image
                        src="/dashboard-preview.png"
                        alt="FlowNote Dashboard Preview"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}
