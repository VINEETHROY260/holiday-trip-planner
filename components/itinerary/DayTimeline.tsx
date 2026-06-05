import { DayPlan } from "@/types";
import { Clock, MapPin } from "lucide-react";

export function DayTimeline({ dayPlan }: { dayPlan: DayPlan }) {
    return (
        <div className="mb-8 relative pl-4">
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="mb-6 relative">
                <div className="absolute -left-[21px] top-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold z-10 border-4 border-background">
                    {dayPlan.day}
                </div>
                <div className="ml-6 py-2">
                    <h3 className="text-xl font-bold">{dayPlan.title}</h3>
                    <p className="text-muted-foreground text-sm">Full Day Activity</p>
                </div>
            </div>

            <div className="space-y-6 ml-6">
                {dayPlan.activities.map((activity, index) => (
                    <div key={index} className="bg-card/50 rounded-lg p-4 border relative hover:bg-card transition-colors">
                        <div className="absolute -left-[30px] top-6 h-3 w-3 rounded-full bg-muted-foreground border-2 border-background z-10"></div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            <div className="inline-flex items-center text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-md w-fit">
                                <Clock className="h-3 w-3 mr-1" />
                                {activity.time}
                            </div>
                            <div className="inline-flex items-center text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3 mr-1" />
                                {activity.location}
                            </div>
                        </div>

                        <h4 className="font-semibold text-base mb-1">{activity.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>

                        {activity.cost ? (
                            <div className="mt-2 text-xs font-medium text-muted-foreground">
                                Est. Cost: ₹ {activity.cost.toLocaleString("en-IN")}
                            </div>
                        ) : null}
                    </div>
                ))}
            </div>
        </div>
    );
}
