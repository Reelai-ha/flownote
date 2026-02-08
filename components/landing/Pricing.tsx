"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, ArrowRight, Loader2 } from "lucide-react"
import { useState } from "react"

export function Pricing() {
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setErrorMessage("")

        try {
            const response = await fetch('/api/join-waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong')
            }

            // Redirect to Dodo Payments
            window.location.href = `https://checkout.dodopayments.com/buy/pdt_0NY3vopmh2qZsJheuX5Zw?email=${encodeURIComponent(email)}`

            setIsSuccess(true)
        } catch (error: any) {
            setErrorMessage(error.message)
            setIsLoading(false)
        }
    }

    return (
        <section id="pricing" className="container py-24 md:py-32 mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-16">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">
                    Get Early Access to <br />
                    <span className="text-[#D97706]">Your AI Flow</span>
                </h2>
                <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed">
                    Be among the first to build your team of specialized AI agents. Lock in your spot now — we'll onboard you personally within 1-2 days.
                </p>
            </div>

            <div className="relative mx-auto max-w-lg">
                {/* Glow Effect */}
                <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-b from-[#D97706] to-[#F59E0B] opacity-20 blur-xl" />

                <div className="relative rounded-[2rem] border-2 border-[#D97706] bg-white p-8 md:p-12 shadow-2xl">
                    {/* Badge */}
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#D97706] to-[#B45309] px-6 py-2 text-sm font-bold text-white shadow-lg flex items-center gap-2">
                        <span>🚀</span> Early Access
                    </div>

                    <div className="text-center mt-6 mb-8">
                        <div className="flex items-baseline justify-center gap-2">
                            <span className="text-6xl font-extrabold tracking-tight text-[#111827]">$59</span>
                            <span className="text-lg text-muted-foreground font-medium">/ one-time</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">+ your Claude subscription</p>
                    </div>

                    <ul className="space-y-4 mb-8">
                        {[
                            "Unlimited Voice Thinking (No daily limits)",
                            "Persistent Memory (Remembers context)",
                            "Smart \"Am I Done?\" Check",
                            "AI Improvement Suggestions",
                            "Multiple Active Notes",
                            "Clean Exports (PDF, DOC, Markdown)"
                        ].map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-[#374151]">
                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5]">
                                    <Check className="h-4 w-4 text-[#059669]" />
                                </div>
                                <span className="font-medium">{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="space-y-4">
                        {!isSuccess ? (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-[#D97706]"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={isLoading}
                                />
                                {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-12 text-lg font-bold bg-[#D97706] hover:bg-[#B45309] shadow-lg shadow-orange-500/20"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            Joining...
                                        </>
                                    ) : (
                                        <>
                                            Get Early Access <ArrowRight className="ml-2 h-5 w-5" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        ) : (
                            <div className="rounded-lg bg-green-50 p-4 text-center text-green-800">
                                <p className="font-medium">Success! You're on the list.</p>
                                <p className="text-sm">We'll be in touch shortly.</p>
                            </div>
                        )}
                        <p className="text-center text-xs text-muted-foreground">
                            Secure payment via Dodo Payments. Cancel anytime.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bring Your Own Claude Section */}
            <div className="mx-auto max-w-4xl mt-24 p-8 rounded-2xl bg-[#FFFBF0] border border-[#FDE68A] flex flex-col md:flex-row gap-8 items-start">
                <div className="shrink-0">
                    <div className="h-16 w-16 rounded-full bg-[#F59E0B] flex items-center justify-center shadow-sm">
                        <div className="text-white">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m21 2-2 2m-7.6 7.6a6.5 6.5 0 1 1 5.3-5.3L3 21l1.3 1.3 2.1-5.5 5.5-2.1 1.3 1.3Z" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-[#422006]">Bring Your Own Claude</h3>
                    <p className="text-[#78350F] leading-relaxed">
                        You'll connect your own Claude Pro or Max subscription ($20-100/mo) for AI capabilities. This keeps your data private, your API costs predictable, and gives you full control over your AI usage.
                    </p>
                    <div className="flex flex-wrap gap-x-8 gap-y-2 pt-2">
                        <div className="flex items-center text-[#92400E] font-medium">
                            <Check className="mr-2 h-4 w-4" /> Your data stays private
                        </div>
                        <div className="flex items-center text-[#92400E] font-medium">
                            <Check className="mr-2 h-4 w-4" /> Predictable API costs
                        </div>
                        <div className="flex items-center text-[#92400E] font-medium">
                            <Check className="mr-2 h-4 w-4" /> Full usage control
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
