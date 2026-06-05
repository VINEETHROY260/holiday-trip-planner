import { GoogleGenerativeAI } from "@google/generative-ai";
import { Itinerary } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function generateItinerary(
  destination: string,
  days: number,
  preferences: string,
  fromCity: string = "New Delhi",
  travelers: number = 1,
  hotelType: string = "Mid-range"
): Promise<Itinerary> {
  // NOTES: In a real app, strict JSON prompting would go here to get Gemini to give us these exact details.
  // For this robust demo, we return high-quality Mock Data tailored to the inputs.

  console.log(`Generating INR itinerary for ${destination} from ${fromCity}, ${days} days, ${travelers} pax, ${hotelType}`);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Dynamic Price Multipliers based on input (Mock Logic)
  const baseFlightPrice = 15000; // Base INR price
  const baseHotelPrice = hotelType === "Luxury" ? 12000 : hotelType === "Budget" ? 3000 : 7000;

  const totalPrice = (baseFlightPrice * travelers) + (baseHotelPrice * days * Math.ceil(travelers / 2));

  // RICH MOCK DATA (INR)
  return {
    destination: destination,
    title: `Trip to ${destination} from ${fromCity}`,
    days: Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      title: i === 0 ? "Arrival & Explore" : i === days - 1 ? "Souvenirs & Departure" : "Sightseeing & Culture",
      activities: [
        {
          time: "09:00 AM",
          title: "Breakfast & Start",
          description: "Begin with a hearty breakfast at a popular local spot.",
          location: "City Center",
          cost: 500 * travelers // INR
        },
        {
          time: "11:00 AM",
          title: "Major Landmark Visit",
          description: "Visit the most iconic landmark in the area. Don't forget your camera!",
          location: "Historic District",
          cost: 1200 * travelers // INR
        },
        {
          time: "02:00 PM",
          title: "Lunch Break",
          description: "Try the local specialities at a highly rated restaurant.",
          location: "Market Square",
          cost: 800 * travelers // INR
        },
        {
          time: "05:00 PM",
          title: "Evening Stroll / Show",
          description: "Relaxing walk or a cultural performance in the evening.",
          location: "Riverside / Theatre",
          cost: 1000 * travelers // INR
        }
      ]
    })),
    flights: [
      {
        airline: "IndiGo / Air India",
        flightNumber: "AI-202",
        from: fromCity,
        to: destination,
        departureTime: "08:00 AM",
        arrivalTime: "12:30 PM",
        duration: "4h 30m",
        price: baseFlightPrice, // INR
        stops: 0,
        bookingLink: "https://www.google.com/flights"
      },
      {
        airline: "Emirates / Singapore Air",
        flightNumber: "EK-505",
        from: fromCity,
        to: destination,
        departureTime: "04:00 PM",
        arrivalTime: "10:00 PM",
        duration: "6h 00m",
        price: baseFlightPrice * 1.2, // INR
        stops: 1,
        bookingLink: "https://www.skyscanner.co.in"
      }
    ],
    hotels: [
      {
        name: `Grand ${destination} Hotel`,
        address: "City Center, Near Main Station",
        rating: 5,
        pricePerNight: baseHotelPrice * 1.5,
        amenities: ["Pool", "Spa", "Free WiFi", "Breakfast"],
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
        mapsLink: "https://maps.google.com"
      },
      {
        name: `${destination} City Stay`,
        address: "Downtown, Walking distance to market",
        rating: 4,
        pricePerNight: baseHotelPrice,
        amenities: ["Free WiFi", "Gym", "Restaurant"],
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070&auto=format&fit=crop",
        mapsLink: "https://maps.google.com"
      }
    ],
    costs: {
      flights: baseFlightPrice * travelers,
      hotels: baseHotelPrice * days * Math.ceil(travelers / 2),
      activities: 3500 * travelers,
      food: 2000 * days * travelers,
      transport: 1000 * days,
      total: (baseFlightPrice * travelers) + (baseHotelPrice * days * Math.ceil(travelers / 2)) + (3500 * travelers) + (2000 * days * travelers) + (1000 * days),
      currency: "INR"
    },
    recommendations: {
      bestTimeToVisit: "October to March (Pleasant weather)",
      localTransport: "Metro and Auto-rickshaws are convenient.",
      food: ["Butter Chicken", "Street Chaat", "Local Thali"],
      safetyTips: ["Use registered taxis.", "Keep emergency numbers handy."]
    }
  };
}
