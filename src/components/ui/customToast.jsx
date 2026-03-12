"use client";

import { toast } from "sonner";
import {
  XCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
  Loader2,
  X,
} from "lucide-react";

const toastStyles = {
  success: {
    bg: "bg-green-50 border-green-400 dark:bg-[#061B11]/90 dark:border-green-900/50 dark:backdrop-blur-md",
    icon: (
      <CheckCircle2
        className="h-5.5 w-5.5 shrink-0 text-green-500 dark:text-green-400"
        strokeWidth={2}
      />
    ),
    titleText: "text-green-800 dark:text-green-200",
    descText: "text-green-800/80 dark:text-green-200/70",
    closeBtn:
      "text-green-800/50 hover:bg-green-100 hover:text-green-800 dark:text-green-200/50 dark:hover:bg-green-950 dark:hover:text-green-200",
  },
  error: {
    bg: "bg-red-50 border-red-400 dark:bg-[#1A0C0C]/90 dark:border-red-900/50 dark:backdrop-blur-md",
    icon: (
      <XCircle
        className="h-5.5 w-5.5 shrink-0 text-red-500 dark:text-red-400"
        strokeWidth={2}
      />
    ),
    titleText: "text-[#7A2727] dark:text-red-200",
    descText: "text-[#7A2727]/80 dark:text-red-200/70",
    closeBtn:
      "text-[#7A2727]/50 hover:bg-red-100 hover:text-[#7A2727] dark:text-red-200/50 dark:hover:bg-red-950 dark:hover:text-red-200",
  },
  warning: {
    bg: "bg-yellow-50 border-yellow-400 dark:bg-[#1C1607]/90 dark:border-yellow-900/50 dark:backdrop-blur-md",
    icon: (
      <AlertTriangle
        className="h-5.5 w-5.5 shrink-0 text-yellow-500 dark:text-yellow-400"
        strokeWidth={2}
      />
    ),
    titleText: "text-yellow-800 dark:text-yellow-200",
    descText: "text-yellow-800/80 dark:text-yellow-200/70",
    closeBtn:
      "text-yellow-800/50 hover:bg-yellow-100 hover:text-yellow-800 dark:text-yellow-200/50 dark:hover:bg-yellow-950 dark:hover:text-yellow-200",
  },
  info: {
    bg: "bg-blue-50 border-blue-400 dark:bg-[#0A121E]/90 dark:border-blue-900/50 dark:backdrop-blur-md",
    icon: (
      <Info
        className="h-5.5 w-5.5 shrink-0 text-blue-500 dark:text-blue-400"
        strokeWidth={2}
      />
    ),
    titleText: "text-blue-800 dark:text-blue-200",
    descText: "text-blue-800/80 dark:text-blue-200/70",
    closeBtn:
      "text-blue-800/50 hover:bg-blue-100 hover:text-blue-800 dark:text-blue-200/50 dark:hover:bg-blue-950 dark:hover:text-blue-200",
  },
  loading: {
    bg: "bg-gray-50 border-gray-400 dark:bg-zinc-900/90 dark:border-zinc-800 dark:backdrop-blur-md",
    icon: (
      <Loader2
        className="h-5.5 w-5.5 shrink-0 text-gray-500 dark:text-zinc-400 animate-spin"
        strokeWidth={2}
      />
    ),
    titleText: "text-gray-800 dark:text-zinc-200",
    descText: "text-gray-800/80 dark:text-zinc-400",
    closeBtn:
      "text-gray-800/50 hover:bg-gray-200 hover:text-gray-800 dark:text-zinc-500 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200",
  },
};

const showToast = ({ type, title, description }) => {
  const s = toastStyles[type];

  return toast.custom(
    (t) => (
      <div
        className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3 shadow-sm ${s.bg}`}
      >
        <div className="flex items-center gap-3">
          {s.icon}
          <div className="flex flex-col gap-0.5">
            <h3 className={`text-[15px] font-medium ${s.titleText}`}>
              {title}
            </h3>
            {description && (
              <p className={`text-[13px] ${s.descText}`}>{description}</p>
            )}
          </div>
        </div>

        {type !== "loading" && (
          <button
            onClick={() => toast.dismiss(t)}
            className={`shrink-0 rounded-md p-1 transition-colors ${s.closeBtn}`}
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}
      </div>
    ),
    {
      duration: type === "loading" ? Infinity : 4000,
    },
  );
};

export const customToast = {
  success: (title, desc) =>
    showToast({ type: "success", title, description: desc }),
  error: (title, desc) =>
    showToast({ type: "error", title, description: desc }),
  warning: (title, desc) =>
    showToast({ type: "warning", title, description: desc }),
  info: (title, desc) => showToast({ type: "info", title, description: desc }),
  loading: (title, desc) =>
    showToast({ type: "loading", title, description: desc }),
  confirm: (title, desc, onConfirm) => {
    const s = toastStyles.warning;
    return toast.custom(
      (t) => (
        <div
          className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-4 py-3 shadow-md ${s.bg}`}
        >
          <div className="flex items-center gap-3">
            {s.icon}
            <div className="flex flex-col gap-0.5">
              <h3 className={`text-[15px] font-medium ${s.titleText}`}>
                {title}
              </h3>
              {desc && (
                <p className={`text-[13px] ${s.descText}`}>{desc}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                onConfirm();
                toast.dismiss(t);
              }}
              className="px-3 py-1.5 bg-primary text-white text-[10px] font-bold uppercase rounded-lg shadow-lg shadow-primary/20 hover:scale-105 transition-all"
            >
              Confirm
            </button>
            <button
              onClick={() => toast.dismiss(t)}
              className="px-3 py-1.5 bg-muted text-muted-foreground text-[10px] font-bold uppercase rounded-lg hover:bg-muted/80 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { duration: 10000, position: "top-center" }
    );
  },
  dismiss: (id) => toast.dismiss(id),
};
