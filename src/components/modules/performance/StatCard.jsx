"use client";

export default function StatCard({ icon: Icon, label, value, suffix = "", color = "primary" }) {
  const colorClasses = {
    primary: {
      bg: "bg-primary/10",
      text: "text-primary",
      border: "border-primary/20",
      glow: "shadow-primary/20",
    },
    accent: {
      bg: "bg-accent/10",
      text: "text-accent",
      border: "border-accent/20",
      glow: "shadow-accent/20",
    },
    secondary: {
      bg: "bg-secondary/50",
      text: "text-foreground",
      border: "border-border",
      glow: "shadow-border/20",
    },
  };

  const colors = colorClasses[color];

  return (
    <div className={`group relative overflow-hidden bg-background border ${colors.border} rounded-xl p-6 shadow-sm hover:shadow-lg ${colors.glow} transition-all duration-300 hover:-translate-y-1`}>
      {/* Background Gradient Effect */}
      <div className={`absolute inset-0 ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      
      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <div className="flex items-baseline gap-1">
            <p className="text-4xl font-heading font-black text-foreground group-hover:scale-105 transition-transform">
              {value.toLocaleString()}
            </p>
            {suffix && (
              <span className="text-base font-semibold text-muted-foreground ml-1">
                {suffix}
              </span>
            )}
          </div>
        </div>
        
        <div className={`p-3 rounded-xl ${colors.bg} ${colors.text} ${colors.border} border group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${colors.bg} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
    </div>
  );
}
