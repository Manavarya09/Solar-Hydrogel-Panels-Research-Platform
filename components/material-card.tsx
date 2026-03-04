import React, { useState } from "react";
import { Pressable, View, Text, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface MaterialCardProps {
  /**
   * Material name
   */
  name: string;
  /**
   * Material description
   */
  description: string;
  /**
   * Material properties (key-value pairs)
   */
  properties: Record<string, string>;
  /**
   * Material color indicator
   */
  color?: "amber" | "blue" | "green";
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Material Card Component
 *
 * An expandable card displaying material science information with microscopic structure details.
 *
 * Usage:
 * ```tsx
 * <MaterialCard
 *   name="Hydrogels"
 *   description="Super absorbent polymer networks"
 *   properties={{ "Absorption": "2.5 L/kg", "Density": "0.8 g/cm³" }}
 *   color="blue"
 * />
 * ```
 */
export function MaterialCard({
  name,
  description,
  properties,
  color = "blue",
  className,
}: MaterialCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const colorClasses = {
    amber: "border-primary",
    blue: "border-waterBlue",
    green: "border-success",
  }[color];

  const colorDotClasses = {
    amber: "bg-primary",
    blue: "bg-waterBlue",
    green: "bg-success",
  }[color];

  return (
    <Pressable
      onPress={() => setIsExpanded(!isExpanded)}
      style={({ pressed }): ViewStyle => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View
        className={cn(
          "border-l-4 bg-surface rounded-lg p-4 shadow-skeuomorphic-md border border-border",
          colorClasses,
          className
        )}
      >
        {/* Header */}
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1 gap-1">
            <View className="flex-row items-center gap-2">
              <View className={cn("w-3 h-3 rounded-full", colorDotClasses)} />
              <Text className="text-sm font-bold text-foreground flex-1">
                {name}
              </Text>
            </View>
            <Text className="text-xs text-muted leading-relaxed ml-5">
              {description}
            </Text>
          </View>
          <Text className="text-lg text-muted">
            {isExpanded ? "−" : "+"}
          </Text>
        </View>

        {/* Expanded content */}
        {isExpanded && (
          <View className="mt-4 pt-4 border-t border-border gap-3">
            {/* Microscopic structure representation */}
            <View className="gap-2">
              <Text className="text-xs font-semibold text-foreground uppercase tracking-widest">
                Microscopic Structure
              </Text>
              <View className="h-20 bg-background rounded-lg border border-border shadow-inset-light items-center justify-center overflow-hidden">
                {/* Simple structure visualization */}
                <View className="flex-row gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <View
                      key={i}
                      className={cn(
                        "w-2 h-12 rounded-full",
                        colorDotClasses
                      )}
                      style={{
                        opacity: 0.3 + (i * 0.15),
                      }}
                    />
                  ))}
                </View>
              </View>
            </View>

            {/* Properties */}
            <View className="gap-2">
              <Text className="text-xs font-semibold text-foreground uppercase tracking-widest">
                Properties
              </Text>
              {Object.entries(properties).map(([key, value], idx) => (
                <View
                  key={idx}
                  className="flex-row justify-between items-center py-2 border-b border-border last:border-b-0"
                >
                  <Text className="text-xs text-muted">{key}</Text>
                  <Text className="text-xs font-semibold text-foreground font-mono">
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}
