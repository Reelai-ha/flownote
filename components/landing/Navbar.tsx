
"use strict";
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between mx-auto px-4 md:px-6">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <span className="text-xl font-bold tracking-tight">FlowNote</span>
                </Link>
                <div className="flex items-center space-x-4">
                    <Link href="#features" className="text-sm font-medium transition-colors hover:text-primary">
                        Features
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium transition-colors hover:text-primary">
                        Pricing
                    </Link>
                    <Button size="sm">Get Early Access</Button>
                </div>
            </div>
        </nav>
    )
}
