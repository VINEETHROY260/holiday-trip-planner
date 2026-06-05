import { Hotel } from "@/types";
import { Star, MapPin, Wifi, Utensils, Waves } from "lucide-react";
import Image from "next/image";

export function HotelCard({ hotel }: { hotel: Hotel }) {
    return (
        <div className="bg-card text-card-foreground rounded-xl border shadow-sm overflow-hidden mb-4 hover:shadow-md transition-shadow">
            <div className="relative h-48 w-full">
                <Image
                    src={hotel.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945"}
                    alt={hotel.name}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center shadow-sm">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 mr-1" />
                    <span className="text-xs font-bold">{hotel.rating}</span>
                </div>
            </div>

            <div className="p-4">
                <h4 className="font-bold text-lg mb-1">{hotel.name}</h4>
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <MapPin className="h-3 w-3 mr-1" />
                    {hotel.address}
                </div>

                <div className="flex gap-2 mb-4">
                    {hotel.amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="text-[10px] bg-secondary/50 px-2 py-1 rounded-full text-secondary-foreground font-medium">
                            {amenity}
                        </span>
                    ))}
                </div>

                <div className="flex justify-between items-center border-t pt-3">
                    <div>
                        <span className="text-lg font-bold text-primary">₹ {hotel.pricePerNight.toLocaleString("en-IN")}</span>
                        <span className="text-xs text-muted-foreground"> / night</span>
                        <p className="text-[10px] text-muted-foreground">+ taxes</p>
                    </div>
                    <div className="flex gap-2">
                        {hotel.mapsLink && (
                            <a href={hotel.mapsLink} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors">
                                <MapPin className="h-4 w-4" />
                            </a>
                        )}
                        <button className="bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
