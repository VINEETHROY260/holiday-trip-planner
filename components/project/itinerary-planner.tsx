"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Plane, Sparkles, Building2, Map } from "lucide-react";
import { createItineraryAction } from "@/app/actions";
import type { Itinerary } from "@/types";
import { FlightCard } from "@/components/itinerary/FlightCard";
import { HotelCard } from "@/components/itinerary/HotelCard";
import { DayTimeline } from "@/components/itinerary/DayTimeline";
import { CostSummary } from "@/components/itinerary/CostSummary";

/* ---------------- SUBMIT BUTTON ---------------- */

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating Itinerary...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Plan
        </>
      )}
    </Button>
  );
}

/* ---------------- MAIN COMPONENT ---------------- */

export function ItineraryPlanner() {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState<string>("3");

  /* ---------------- SAFE HANDLE SUBMIT ---------------- */
  async function handleSubmit(formData: FormData) {
    setError(null);
    setItinerary(null);

    // Ensure "days" is always present
    formData.set("days", days);

    let result;
    try {
      result = await createItineraryAction(formData);
    } catch (err) {
      console.error("Action call failed:", err);
      setError("Failed to contact server.");
      return;
    }

    // 🔒 HARD GUARDS
    if (!result || typeof result !== "object") {
      setError("Invalid response from server.");
      return;
    }

    if ("error" in result && result.error) {
      setError(result.error);
      return;
    }

    if ("data" in result && result.data) {
      setItinerary(result.data);
      return;
    }

    setError("Unexpected server response.");
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-7xl mx-auto p-4">
      {/* LEFT COLUMN - FORM */}
      <div className="lg:col-span-4 h-fit space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Plan Your Trip</CardTitle>
            <CardDescription>
              Tell us your preferences and let AI design your perfect holiday.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form action={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  name="destination"
                  placeholder="e.g. Paris, Tokyo, Bali"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Duration (Days)</Label>
                <Select value={days} onValueChange={setDays}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((d) => (
                      <SelectItem key={d} value={d.toString()}>
                        {d} Days
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Hidden input so FormData always has days */}
                <input type="hidden" name="days" value={days} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fromCity">From City</Label>
                  <Input id="fromCity" name="fromCity" placeholder="e.g. Delhi" defaultValue="Delhi" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="travelers">Travelers</Label>
                  <Select name="travelers" defaultValue="1">
                    <SelectTrigger>
                      <SelectValue placeholder="1 Person" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num} Person{num > 1 ? 's' : ''}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hotelType">Hotel Budget</Label>
                <Select name="hotelType" defaultValue="Mid-range">
                  <SelectTrigger>
                    <SelectValue placeholder="Mid-range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Budget">Budget (₹)</SelectItem>
                    <SelectItem value="Mid-range">Mid-range (₹₹)</SelectItem>
                    <SelectItem value="Luxury">Luxury (₹₹₹)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferences">Interests & Preferences</Label>
                <Textarea
                  id="preferences"
                  name="preferences"
                  placeholder="e.g. History, Food, Relaxing, Hiking..."
                  className="min-h-[100px]"
                />
              </div>

              <SubmitButton />

              {error && (
                <p className="text-red-500 text-sm mt-2">{error}</p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Cost Summary (Sticky on Desktop) */}
        {itinerary && <div className="hidden lg:block sticky top-20"><CostSummary costs={itinerary.costs} /></div>}
      </div>

      {/* RIGHT COLUMN - RESULTS */}
      <div className="lg:col-span-8 space-y-8">
        {itinerary ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header */}
            <div className="flex items-center space-x-3 border-b pb-4">
              <Plane className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">{itinerary.title}</h2>
            </div>

            {/* Mobile Cost Summary */}
            <div className="lg:hidden">
              <CostSummary costs={itinerary.costs} />
            </div>

            {/* Flights Section */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Plane className="h-5 w-5" /> Recommended Flights
              </h3>
              <div className="grid gap-4">
                {itinerary.flights.map((flight, idx) => (
                  <FlightCard key={idx} flight={flight} />
                ))}
              </div>
            </div>

            {/* Hotels Section */}
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5" /> Recommended Hotels
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {itinerary.hotels.map((hotel, idx) => (
                  <HotelCard key={idx} hotel={hotel} />
                ))}
              </div>
            </div>

            {/* Day-wise Itinerary */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Map className="h-5 w-5" /> Day-by-Day Itinerary
              </h3>
              <div className="pl-2">
                {itinerary.days.map((dayPlan, idx) => (
                  <DayTimeline key={idx} dayPlan={dayPlan} />
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-muted/30 p-6 rounded-xl border">
              <h3 className="font-bold mb-2">Travel Tips</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li><strong>Best Time to Visit:</strong> {itinerary.recommendations.bestTimeToVisit}</li>
                <li><strong>Transport:</strong> {itinerary.recommendations.localTransport}</li>
                <li><strong>Safety:</strong> {itinerary.recommendations.safetyTips[0]}</li>
              </ul>
            </div>

          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-xl text-muted-foreground min-h-[400px]">
            <Sparkles className="h-16 w-16 mb-4 opacity-20" />
            <p className="text-xl font-medium">Your dream trip awaits</p>
            <p className="text-muted-foreground">Enter your details to generate a complete itinerary.</p>
          </div>
        )}
      </div>
    </div>
  );
}
