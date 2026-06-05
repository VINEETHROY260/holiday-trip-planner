import { CostBreakdown } from "@/types";
import { Wallet } from "lucide-react";

export function CostSummary({ costs }: { costs: CostBreakdown }) {
    return (
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20 p-6">
            <div className="flex items-center gap-2 mb-4">
                <Wallet className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-lg">Estimated Trip Cost</h3>
            </div>

            <div className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Flights</span>
                    <span className="font-medium">₹ {costs.flights.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Hotels</span>
                    <span className="font-medium">₹ {costs.hotels.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Activities</span>
                    <span className="font-medium">₹ {costs.activities.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Food & Dining</span>
                    <span className="font-medium">₹ {costs.food.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Transport</span>
                    <span className="font-medium">₹ {costs.transport.toLocaleString("en-IN")}</span>
                </div>

                <div className="h-px bg-border my-2"></div>

                <div className="flex justify-between items-end">
                    <span className="font-bold">Total Estimate</span>
                    <span className="text-2xl font-bold text-primary">₹ {costs.total.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-[10px] text-muted-foreground text-right mt-1">*Prices are real-time estimates</p>
            </div>
        </div>
    );
}
