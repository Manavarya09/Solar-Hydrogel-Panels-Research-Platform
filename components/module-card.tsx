import React from "react";
import { Pressable, View, Text, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface ModuleCardProps {
  /**
   * Module name
   */
  name: string;
  /**
   * Module description
   */
  description: string;
  /**
   * Module icon or indicator (color)
   */
  color?: "amber" | "blue" | "green" | "red";
  /**
   * Callback when card is pressed
   */
  onPress?: () => void;
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Module Card Component
 *
 * A metal panel card representing a system architecture module.
 * Inspired by engineering schematic diagrams.
 *
 * Usage:
 * ```tsx
 * <ModuleCard
 *   name="Hydrogel Absorption Layer"
 *   description="Super absorbent polymer networks"
 *   color="blue"
 *   onPress={() => setSelectedModule("hydrogel")}
 * />
 * ```
 */
export function ModuleCard({
  name,
  description,
  color = "amber",
  onPress,
  className,
}: ModuleCardProps) {
  const colorClasses = {
    amber: "border-primary",
    blue: "border-waterBlue",
    green: "border-success",
    red: "border-error",
  }[color];

  const colorDotClasses = {
    amber: "bg-primary",
    blue: "bg-waterBlue",
    green: "bg-success",
    red: "bg-error",
  }[color];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }): ViewStyle => ({
        opacity: pressed ? 0.8 : 1,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View
        className={cn(
          "border-l-4 bg-surface rounded-lg p-4 shadow-skeuomorphic-md border border-border",
          colorClasses,
          className
        )}
      >
        {/* Header with indicator */}
        <View className="flex-row items-start gap-3 mb-2">
          <View className={cn("w-3 h-3 rounded-full mt-1", colorDotClasses)} />
          <Text className="text-sm font-bold text-foreground flex-1">
            {name}
          </Text>
        </View>

        {/* Description */}
        <Text className="text-xs text-muted leading-relaxed ml-6">
          {description}
        </Text>

        {/* Tap indicator */}
        {onPress && (
          <Text className="text-xs text-muted mt-3 ml-6 italic">
            Tap to inspect →
          </Text>
        )}
      </View>
    </Pressable>
  );
}
