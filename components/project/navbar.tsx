"use strict";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plane } from "lucide-react";

export function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <Plane className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        VoyageAI
                    </span>
                </Link>

                <nav className="hidden md:flex items-center space-x-6">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/itinerary" className="text-sm font-medium hover:text-primary transition-colors">
                        Itineraries
                    </Link>
                    <Link href="/destinations" className="text-sm font-medium hover:text-primary transition-colors">
                        Destinations
                    </Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href="/login">Sign In</Link>
                    </Button>
                    <Button size="sm" asChild>
                        <Link href="/itinerary">Start Planning</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
