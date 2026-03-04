import React, { useState } from "react";
import { Pressable, View, Text, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface TimelinePhaseProps {
  /**
   * Phase number (1-4)
   */
  phaseNumber: number;
  /**
   * Phase title
   */
  title: string;
  /**
   * Phase description
   */
  description: string;
  /**
   * Timeline duration
   */
  duration: string;
  /**
   * Key milestones
   */
  milestones: string[];
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Timeline Phase Component
 *
 * Displays a phase in the implementation roadmap with mechanical timeline styling.
 *
 * Usage:
 * ```tsx
 * <TimelinePhase
 *   phaseNumber={1}
 *   title="Research and Material Selection"
 *   description="Conduct comprehensive research..."
 *   duration="6 months"
 *   milestones={["Material evaluation", "Supplier selection"]}
 * />
 * ```
 */
export function TimelinePhase({
  phaseNumber,
  title,
  description,
  duration,
  milestones,
  className,
}: TimelinePhaseProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const phaseColors = {
    1: "border-primary",
    2: "border-waterBlue",
    3: "border-success",
    4: "border-warning",
  }[phaseNumber as 1 | 2 | 3 | 4] || "border-primary";

  const phaseBgColors = {
    1: "bg-primary",
    2: "bg-waterBlue",
    3: "bg-success",
    4: "bg-warning",
  }[phaseNumber as 1 | 2 | 3 | 4] || "bg-primary";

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
          phaseColors,
          className
        )}
      >
        {/* Header */}
        <View className="flex-row items-start justify-between gap-3 mb-3">
          <View className="flex-row items-center gap-3 flex-1">
            {/* Phase indicator */}
            <View
              className={cn(
                "w-10 h-10 rounded-full items-center justify-center shadow-skeuomorphic-md",
                phaseBgColors
              )}
            >
              <Text className="text-lg font-bold text-background">
                {phaseNumber}
              </Text>
            </View>

            {/* Title and duration */}
            <View className="flex-1 gap-1">
              <Text className="text-sm font-bold text-foreground">
                {title}
              </Text>
              <Text className="text-xs text-muted">
                {duration}
              </Text>
            </View>
          </View>

          {/* Expand indicator */}
          <Text className="text-lg text-muted">
            {isExpanded ? "−" : "+"}
          </Text>
        </View>

        {/* Description */}
        <Text className="text-xs text-muted leading-relaxed ml-13 mb-3">
          {description}
        </Text>

        {/* Expanded content */}
        {isExpanded && (
          <View className="pt-3 border-t border-border gap-3">
            <View className="gap-2">
              <Text className="text-xs font-semibold text-foreground uppercase tracking-widest">
                Key Milestones
              </Text>
              {milestones.map((milestone, idx) => (
                <View key={idx} className="flex-row gap-2 items-start">
                  <View className={cn("w-1.5 h-1.5 rounded-full mt-1.5", phaseBgColors)} />
                  <Text className="text-xs text-muted flex-1 leading-relaxed">
                    {milestone}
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
