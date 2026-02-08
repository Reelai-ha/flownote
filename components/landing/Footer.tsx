
import Link from "next/link"

export function Footer() {
    return (
        <footer className="border-t py-12 md:py-16">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto px-4">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    Built by <span className="font-semibold text-foreground">FlowNote</span>. The code is available on <Link href="#" className="underline underline-offset-4">GitHub</Link>.
                </p>
                <div className="flex gap-4">
                    <Link href="#" className="text-sm font-medium underline underline-offset-4">Terms</Link>
                    <Link href="#" className="text-sm font-medium underline underline-offset-4">Privacy</Link>
                </div>
            </div>
        </footer>
    )
}
