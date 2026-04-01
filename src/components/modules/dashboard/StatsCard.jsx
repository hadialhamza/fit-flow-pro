import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

const cardGradients = [
  "from-primary/10 to-primary/5",
  "from-accent/10 to-accent/5",
  "from-blue-500/10 to-blue-500/5",
  "from-purple-500/10 to-purple-500/5",
];

const iconBgGradients = [
  "from-primary/20 to-primary/10 text-primary border-primary/20",
  "from-accent/20 to-accent/10 text-accent border-accent/20",
  "from-blue-500/20 to-blue-500/10 text-blue-500 border-blue-500/20",
  "from-purple-500/20 to-purple-500/10 text-purple-500 border-purple-500/20",
];

const StatsCard = ({
  title,
  value,
  change,
  trend = "up",
  icon: Icon,
  className,
  index = 0,
  loading = false,
}) => {
  const isPositive = trend === "up";
  const bgGradient = cardGradients[index % cardGradients.length];
  const iconGradient = iconBgGradients[index % iconBgGradients.length];

  if (loading) {
    return (
      <Card
        padding="sm"
        className={cn(
          "h-full relative overflow-hidden group border-border/50",
          className,
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-linear-to-br opacity-20",
            bgGradient,
          )}
        />
        <CardContent className="space-y-4 p-5 relative z-10 animate-pulse">
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 bg-secondary rounded-md" />
            <div className="h-10 w-10 bg-secondary rounded-xl" />
          </div>
          <div className="space-y-3">
            <div className="h-8 w-16 bg-secondary rounded-md" />
            <div className="h-4 w-32 bg-secondary rounded-md" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      hoverEffect={false}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden border-border/50",
        className,
      )}
    >
      {/* Background subtle gradient */}
      <div
        className={cn(
          "absolute inset-0 bg-linear-to-br opacity-40",
          bgGradient,
        )}
      />

      <CardContent className="space-y-3 p-4 relative z-10 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase opacity-80">
            {title}
          </span>
          <div
            className={cn(
              "p-2 rounded-lg bg-linear-to-br border shadow-xs backdrop-blur-sm",
              iconGradient,
            )}
          >
            {Icon && <Icon className="h-4 w-4" strokeWidth={2.5} />}
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-2xl font-heading font-bold tracking-tight text-foreground">
            {value}
          </h3>

          {change && (
            <div className="flex items-center gap-1.5 text-xs">
              <span
                className={cn(
                  "flex items-center font-bold px-1.5 py-0.5 rounded-md",
                  isPositive
                    ? "text-emerald-500 bg-emerald-500/10"
                    : "text-rose-500 bg-rose-500/10",
                )}
              >
                {isPositive ? (
                  <ArrowUp className="h-3 w-3 mr-0.5" />
                ) : (
                  <ArrowDown className="h-3 w-3 mr-0.5" />
                )}
                {change}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
