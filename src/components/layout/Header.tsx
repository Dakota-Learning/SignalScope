import Link from "next/link";
import Image from "next/image";
import { Bell, Menu, Search } from "lucide-react";


export default function Header() {
    return (
        <section className="w-full h-16 bg-background border-b border-b-border sticky top-0 z-50">
            <nav className="flex w-full h-full justify-between items-center">
                <div className="ml-4">
                    <Link href="/" className="flex items-center text-2xl font-bold tracking-tight text-text-primary">
                        <Image 
                    src="/signalscope-waveform-tight-crop.png"
                    alt="Waveform Logo for Signal Scope"
                    width={50}
                    height={64}
                    className="pr-2"
                        />
                        SignalScope
                    </Link>
                </div>
                <div className="flex  ">
                <div className="flex items-center">
                    <div className="hidden lg:flex justify-between bg-surface text-text-secondary rounded-lg px-4 border border-border w-84 mr-4">
                        <div className="flex">
                            <Search className="pr-2"/>
                            <input placeholder="Search scans, websites..."></input>
                        </div>
                        <kbd>⌘ K</kbd>
                    </div>
                    <div className="flex items-center justify-between">
                        <Bell className="h-8 w-8 text-text-primary mr-4" />
                        <Menu className="md:hidden h-8 w-8 mr-4"/>
                    </div>
                    <div className="hidden md:block bg-primary-dark rounded-full p-2 mr-4">
                        <p>DM</p>
                    </div>
                </div>
                </div>
            </nav>
        </section>
    )
}