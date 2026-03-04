import React, { useState } from "react";
import { Pressable, View, Text, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface ArchitecturalRenderProps {
  /**
   * Application name
   */
  name: string;
  /**
   * Application description
   */
  description: string;
  /**
   * Estimated water production
   */
  waterProduction: string;
  /**
   * Implementation considerations
   */
  considerations: string[];
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Architectural Render Component
 *
 * Displays real-world application scenarios with implementation details.
 *
 * Usage:
 * ```tsx
 * <ArchitecturalRender
 *   name="Residential Rooftops"
 *   description="Solar hydrogel panels installed on residential roofs..."
 *   waterProduction="50-100 L/day"
 *   considerations={["Roof load capacity", "Weather resistance"]}
 * />
 * ```
 */
export function ArchitecturalRender({
  name,
  description,
  waterProduction,
  considerations,
  className,
}: ArchitecturalRenderProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Pressable
      onPress={() => setIsExpanded(!isExpanded)}
      style={({ pressed }): ViewStyle => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View
        className={cn(
          "bg-surface rounded-lg border border-border shadow-skeuomorphic-md overflow-hidden",
          className
        )}
      >
        {/* Render visualization */}
        <View className="h-32 bg-gradient-to-b from-primary via-sandBeige to-background items-center justify-center border-b border-border">
          <Text className="text-sm font-semibold text-foreground opacity-70">
            Architectural Render
          </Text>
        </View>

        {/* Content */}
        <View className="p-4 gap-3">
          {/* Header */}
          <View className="flex-row items-start justify-between gap-3">
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-foreground">
                {name}
              </Text>
              <Text className="text-xs text-muted leading-relaxed">
                {description}
              </Text>
            </View>
            <Text className="text-lg text-muted">
              {isExpanded ? "−" : "+"}
            </Text>
          </View>

          {/* Water production */}
          <View className="flex-row items-center gap-2 py-2 px-3 bg-background rounded-lg border border-border">
            <Text className="text-xs text-muted uppercase tracking-widest">
              Water Production
            </Text>
            <Text className="text-sm font-bold text-waterBlue font-mono flex-1 text-right">
              {waterProduction}
            </Text>
          </View>

          {/* Expanded content */}
          {isExpanded && (
            <View className="gap-3 pt-3 border-t border-border">
              <View className="gap-2">
                <Text className="text-xs font-semibold text-foreground uppercase tracking-widest">
                  Implementation Considerations
                </Text>
                {considerations.map((consideration, idx) => (
                  <View key={idx} className="flex-row gap-2 items-start">
                    <View className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                    <Text className="text-xs text-muted flex-1 leading-relaxed">
                      {consideration}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}
