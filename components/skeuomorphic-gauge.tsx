import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { cn } from "@/lib/utils";

export interface SkeuomorphicGaugeProps {
  /**
   * Gauge label
   */
  label: string;
  /**
   * Current value (0-100)
   */
  value: number;
  /**
   * Maximum value for the gauge
   */
  max?: number;
  /**
   * Unit label (e.g., "L/m²", "%", "°C")
   */
  unit?: string;
  /**
   * Color of the gauge fill: "amber" | "blue" | "green" | "red"
   */
  color?: "amber" | "blue" | "green" | "red";
  /**
   * Gauge type: "circular" | "linear"
   */
  type?: "circular" | "linear";
  /**
   * Optional className
   */
   className?: string;
}

/**
 * Skeuomorphic Gauge Component
 *
 * An analog-style gauge with animated needle or fill.
 * Inspired by scientific instruments and engineering dashboards.
 *
 * Usage:
 * ```tsx
 * <SkeuomorphicGauge
 *   label="Water Production"
 *   value={4.2}
 *   max={5}
 *   unit="L/m²"
 *   color="blue"
 *   type="circular"
 * />
 * ```
 */
export function SkeuomorphicGauge({
  label,
  value,
  max = 100,
  unit = "",
  color = "amber",
  type = "circular",
  className,
}: SkeuomorphicGaugeProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Animate value change
    const interval = setInterval(() => {
      setDisplayValue((prev) => {
        const diff = value - prev;
        if (Math.abs(diff) < 0.1) {
          return value;
        }
        return prev + diff * 0.1;
      });
    }, 16);

    return () => clearInterval(interval);
  }, [value]);

  const percentage = (displayValue / max) * 100;

  const colorClasses = {
    amber: "bg-primary",
    blue: "bg-waterBlue",
    green: "bg-success",
    red: "bg-error",
  }[color];

  if (type === "linear") {
    return (
      <View className={cn("gap-2", className)}>
        <Text className="text-sm font-semibold text-foreground uppercase tracking-widest">
          {label}
        </Text>

        {/* Linear gauge background */}
        <View className="h-6 bg-surface rounded-full border border-border shadow-inset-light overflow-hidden">
          {/* Animated fill */}
          <View
            className={cn("h-full rounded-full transition-all", colorClasses)}
            style={{
              width: `${Math.min(percentage, 100)}%`,
            }}
          />
        </View>

        {/* Value display */}
        <View className="flex-row justify-between items-center">
          <Text className="text-xs text-muted uppercase tracking-widest">
            {displayValue.toFixed(1)} {unit}
          </Text>
          <Text className="text-xs text-muted">
            {Math.round(percentage)}%
          </Text>
        </View>
      </View>
    );
  }

  // Circular gauge
  return (
    <View className={cn("items-center gap-3", className)}>
      <Text className="text-sm font-semibold text-foreground uppercase tracking-widest">
        {label}
      </Text>

      {/* Circular gauge representation */}
      <View className="w-24 h-24 rounded-full border-4 border-border bg-surface shadow-skeuomorphic-md items-center justify-center">
        <View className="items-center">
          <Text className="text-2xl font-bold text-foreground font-mono">
            {displayValue.toFixed(1)}
          </Text>
          <Text className="text-xs text-muted">{unit}</Text>
        </View>
      </View>

      {/* Percentage indicator */}
      <View className="w-20 h-2 bg-surface rounded-full border border-border shadow-inset-light overflow-hidden">
        <View
          className={cn("h-full rounded-full", colorClasses)}
          style={{
            width: `${Math.min(percentage, 100)}%`,
          }}
        />
      </View>
    </View>
  );
}
