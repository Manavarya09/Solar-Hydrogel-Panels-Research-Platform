import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { cn } from "@/lib/utils";

export interface AnimatedGaugeProps {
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
   * Color of the gauge: "amber" | "blue" | "green" | "red"
   */
  color?: "amber" | "blue" | "green" | "red";
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Animated Gauge Component
 *
 * A circular gauge with animated needle that smoothly transitions to new values.
 * Inspired by analog instruments and scientific dashboards.
 *
 * Usage:
 * ```tsx
 * <AnimatedGauge
 *   label="Solar Intensity"
 *   value={72}
 *   max={100}
 *   unit="W/m²"
 *   color="amber"
 * />
 * ```
 */
export function AnimatedGauge({
  label,
  value,
  max = 100,
  unit = "",
  color = "amber",
  className,
}: AnimatedGaugeProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Animate value change smoothly
    let animationFrame: ReturnType<typeof setTimeout>;
    const animate = () => {
      setDisplayValue((prev) => {
        const diff = value - prev;
        if (Math.abs(diff) < 0.1) {
          return value;
        }
        return prev + diff * 0.15;
      });
      animationFrame = setTimeout(animate, 16);
    };

    animate();
    return () => clearTimeout(animationFrame);
  }, [value]);

  const percentage = (displayValue / max) * 100;
  const rotation = `${(percentage / 100) * 270 - 135}deg`; // 270 degree arc, centered

  const colorClasses = {
    amber: "border-primary",
    blue: "border-waterBlue",
    green: "border-success",
    red: "border-error",
  }[color];

  const dotColorClasses = {
    amber: "bg-primary",
    blue: "bg-waterBlue",
    green: "bg-success",
    red: "bg-error",
  }[color];

  return (
    <View className={cn("items-center gap-3", className)}>
      <Text className="text-sm font-semibold text-foreground uppercase tracking-widest">
        {label}
      </Text>

      {/* Circular gauge container */}
      <View className="w-32 h-32 rounded-full border-4 border-border bg-surface shadow-skeuomorphic-lg items-center justify-center relative">
        {/* Gauge arc background */}
        <View className="absolute w-full h-full rounded-full border-8 border-transparent border-t-border border-r-border opacity-30" />

        {/* Animated needle */}
        <View
          className="absolute w-1 h-12 origin-bottom"
          style={{
            transform: [{ rotate: rotation }],
            bottom: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.3)",
          }}
        />

        {/* Center dot */}
        <View className={cn("w-4 h-4 rounded-full shadow-skeuomorphic-md", dotColorClasses)} />

        {/* Value display */}
        <View className="absolute items-center bottom-4">
          <Text className="text-xl font-bold text-foreground font-mono">
            {displayValue.toFixed(1)}
          </Text>
          <Text className="text-xs text-muted">{unit}</Text>
        </View>
      </View>

      {/* Percentage indicator */}
      <Text className="text-xs text-muted">
        {Math.round(percentage)}% of {max} {unit}
      </Text>
    </View>
  );
}
