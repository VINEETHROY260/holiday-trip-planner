import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

interface DestinationCardProps {
    name: string;
    description: string;
    image: string;
    activities: string[];
}

export function DestinationCard({ name, description, image, activities }: DestinationCardProps) {
    return (
        <Card className="overflow-hidden h-full flex flex-col group hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full overflow-hidden">
                {/* Placeholder for real image or next/image if external loader configured */}
                <div className="absolute inset-0 bg-muted flex items-center justify-center text-muted-foreground">
                    <span className="sr-only">{name} Image</span>
                    {/* Simulating image with colored div for now or real image if available */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-950 dark:to-purple-950" />
                </div>
                <div className="absolute bottom-2 left-2 bg-black/60 text-white px-2 py-1 rounded text-xs font-semibold flex items-center">
                    <MapPin className="h-3 w-3 mr-1" /> {name}
                </div>
            </div>
            <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm line-clamp-3">{description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {activities.slice(0, 3).map((act, i) => (
                        <span key={i} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{act}</span>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full">
                    <Link href={`/itinerary?destination=${name}`}>Plan Trip Here</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
