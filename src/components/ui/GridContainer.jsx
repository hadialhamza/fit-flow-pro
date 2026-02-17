import React from "react";
import { cn } from "@/lib/utils";

const GridContainer = ({
  children,
  cols = 3,
  gap = "md", // sm | md | lg | xl
  className,
}) => {
  const columnMaps = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  const gapMaps = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-10",
  };

  return (
    <div
      className={cn(
        "grid w-full",
        columnMaps[cols] || columnMaps[3],
        gapMaps[gap] || gapMaps["md"],
        className,
      )}
    >
      {children}
    </div>
  );
};

GridContainer.displayName = "GridContainer";

export default GridContainer;
