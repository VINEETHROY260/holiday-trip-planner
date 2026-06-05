import { Flight } from "@/types";
import { Plane, Clock, ArrowRight } from "lucide-react";

export function FlightCard({ flight }: { flight: Flight }) {
    return (
        <div className="bg-card text-card-foreground rounded-xl border shadow-sm p-4 mb-4">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Plane className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h4 className="font-semibold">{flight.airline}</h4>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">{flight.flightNumber}</span>
                            {flight.bookingLink && <a href={flight.bookingLink} target="_blank" className="text-xs text-primary hover:underline">Book Now</a>}
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <span className="text-xl font-bold text-primary">₹ {flight.price.toLocaleString("en-IN")}</span>
                    <p className="text-xs text-muted-foreground">per person</p>
                </div>
            </div>

            <div className="flex items-center justify-between text-sm">
                <div className="text-center">
                    <p className="font-medium text-lg">{flight.departureTime}</p>
                    <p className="text-muted-foreground">{flight.from}</p>
                </div>

                <div className="flex-1 px-4 flex flex-col items-center">
                    <p className="text-xs text-muted-foreground mb-1">{flight.duration}</p>
                    <div className="w-full h-[2px] bg-border relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2">
                            <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{flight.stops === 0 ? "Non-stop" : `${flight.stops} stop`}</p>
                </div>

                <div className="text-center">
                    <p className="font-medium text-lg">{flight.arrivalTime}</p>
                    <p className="text-muted-foreground">{flight.to}</p>
                </div>
            </div>
        </div>
    );
}
