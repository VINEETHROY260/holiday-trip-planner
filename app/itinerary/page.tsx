import { ItineraryPlanner } from "@/components/project/itinerary-planner";

export default function ItineraryPage() {
    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12 space-y-4">
                <h1 className="text-3xl md:text-5xl font-bold">AI Trip Planner</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Design your perfect getaway in seconds. Our AI considers your style, budget, and schedule.
                </p>
            </div>
            <ItineraryPlanner />
        </div>
    );
}
