import React from "react";
import { cn } from "@/lib/utils";

/**
 * A globally reusable component for decorative background elements.S
 *
 * @param {Object} props
 * @param {string} [props.text="FITNESS"] - The background vertical text.
 * @param {boolean} [props.showText=true] - Whether to show the vertical text.
 * @param {string} [props.textClassName] - Additional classes for the text container.
 * @param {Object|string} [props.align] - Alignment config. Can be a string ('left', 'right', 'top-left', etc.) or an object { text: 'right' }.
 */
const DecorativeElements = ({
  text = "FITNESS",
  showText = true,
  textClassName,
  align,
}) => {
  // Helper to generate alignment classes
  const getAlignClasses = (elementName) => {
    const position = typeof align === "string" ? align : align?.[elementName];

    switch (position) {
      case "left":
        return "left-0 top-1/2 -translate-y-1/2";
      case "right":
        return "right-0 top-1/2 -translate-y-1/2";
      case "top":
        return "top-0 left-1/2 -translate-x-1/2";
      case "bottom":
        return "bottom-0 left-1/2 -translate-x-1/2";
      case "top-left":
        return "top-0 left-0";
      case "top-right":
        return "top-0 right-0";
      case "bottom-left":
        return "bottom-0 left-0";
      case "bottom-right":
        return "bottom-0 right-0";
      default:
        return "";
    }
  };

  return (
    <>
      {/* Background Typography (Vertical) */}
      {showText && (
        <div
          className={cn(
            "hidden lg:block absolute select-none z-0 pointer-events-none -rotate-90",
            getAlignClasses("text"),
            textClassName,
          )}
        >
          <h2 className="text-[120px] font-extrabold tracking-widest text-foreground/5 opacity-70 font-heading uppercase">
            {text}
          </h2>
        </div>
      )}
    </>
  );
};

export default DecorativeElements;
