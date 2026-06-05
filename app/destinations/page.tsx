import { DestinationCard } from "@/components/project/destination-card";

const mockDestinations = [
    {
        name: "Kyoto, Japan",
        description: "Experience the perfect blend of ancient traditions and modern life. Visit stunning temples, bamboo forests, and enjoy authentic kaiseki dining.",
        image: "/images/kyoto.jpg",
        activities: ["Temples", "Culture", "Food", "Nature"]
    },
    {
        name: "Santorini, Greece",
        description: "Famous for its whitewashed houses, blue-domed churches, and stunning sunsets. A perfect romantic getaway.",
        image: "/images/santorini.jpg",
        activities: ["Beaches", "Sunsets", "Romance", "Food"]
    },
    {
        name: "Bali, Indonesia",
        description: "A tropical paradise known for its beaches, coral reefs, and volcanic mountains. Detailed with iconic rice paddies and spiritual retreats.",
        image: "/images/bali.jpg",
        activities: ["Beaches", "Surfing", "Yoga", "Nature"]
    },
    {
        name: "Reykjavik, Iceland",
        description: "Gateway to the land of fire and ice. Witness the northern lights, soak in geothermal lagoons, and explore dramatic landscapes.",
        image: "/images/reykjavik.jpg",
        activities: ["Northern Lights", "Adventure", "Nature", "Spas"]
    },
    {
        name: "New York City, USA",
        description: "The city that never sleeps. Explore iconic landmarks, world-class museums, Broadway shows, and diverse culinary scenes.",
        image: "/images/nyc.jpg",
        activities: ["City", "Culture", "Shopping", "Food"]
    },
    {
        name: "Cape Town, South Africa",
        description: "Where the mountains meet the sea. Visit Table Mountain, see penguins at Boulders Beach, and tour the Winelands.",
        image: "/images/capetown.jpg",
        activities: ["Nature", "Wildlife", "Wine", "Adventure"]
    }
];

export default function DestinationsPage() {
    return (
        <div className="container mx-auto py-12 px-4">
            <div className="text-center mb-12 space-y-4">
                <h1 className="text-3xl md:text-5xl font-bold">Explore Destinations</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Discover your next adventure from our curated list of top holiday spots.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockDestinations.map((dest, i) => (
                    <DestinationCard key={i} {...dest} />
                ))}
            </div>
        </div>
    );
}
