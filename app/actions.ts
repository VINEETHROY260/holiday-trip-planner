"use server";

import { generateItinerary } from "@/lib/ai";
import type { Itinerary } from "@/types";

export async function createItineraryAction(
  formData: FormData
): Promise<{ data?: Itinerary; error?: string }> {
  try {
    // ---- Read form values safely ----
    const destination = String(formData.get("destination") || "");
    const fromCity = String(formData.get("fromCity") || "New Delhi");
    const daysRaw = String(formData.get("days") || "");
    const travelersRaw = String(formData.get("travelers") || "1");
    const hotelType = String(formData.get("hotelType") || "Mid-range");
    const preferences = String(formData.get("preferences") || "");

    const days = Number(daysRaw);
    const travelers = Number(travelersRaw);

    if (!destination || !days || Number.isNaN(days)) {
      return { error: "Invalid input. Please check your form values." };
    }

    // ---- Call AI ----
    const itinerary = await generateItinerary(destination, days, preferences, fromCity, travelers, hotelType);

    if (!itinerary) {
      return { error: "AI returned empty response." };
    }

    // ✅ ALWAYS return object
    return { data: itinerary };
  } catch (err) {
    console.error("createItineraryAction FAILED:", err);

    // ✅ ALWAYS return object
    return {
      error: "Server error while generating itinerary.",
    };
  }
}
