import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-background to-muted/20">
      <section className="container px-4 md:px-6 flex flex-col items-center text-center space-y-8 py-20">
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Your Dream Holiday, <br />
            Planned by AI in Seconds.
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Experience the future of travel planning. Tell us where you want to go,
            and let our AI craft the perfect itinerary tailored to your preferences.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 min-w-[300px]">
          <Button size="lg" className="h-12 px-8 text-lg" asChild>
            <Link href="/itinerary">
              Start Planning <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
            Explore Destinations <MapPin className="ml-2 h-5 w-5" />
          </Button>
        </div>

        <div className="pt-12 w-full max-w-5xl">
          {/* Placeholder for Hero Image or 3D Element */}
          <div className="aspect-video rounded-xl bg-muted/50 border flex items-center justify-center shadow-lg">
            <p className="text-muted-foreground">Interactive Map / Hero Image Placeholder</p>
          </div>
        </div>
      </section>
    </div>
  );
}
