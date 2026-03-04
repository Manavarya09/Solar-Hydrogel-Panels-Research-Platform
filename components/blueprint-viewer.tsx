import React, { useState } from "react";
import { View, Text, Pressable, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface BlueprintViewerProps {
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Blueprint Viewer Component
 *
 * Displays CAD-style blueprint with cross-section and component labels.
 * Inspired by engineering drafting boards.
 *
 * Usage:
 * ```tsx
 * <BlueprintViewer />
 * ```
 */
export function BlueprintViewer({ className }: BlueprintViewerProps) {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const components = [
    { id: "solar", name: "Solar Heating Layer", x: "20%", y: "10%" },
    { id: "hydrogel", name: "Hydrogel Chamber", x: "20%", y: "35%" },
    { id: "vapor", name: "Vapor Channel", x: "50%", y: "35%" },
    { id: "condensation", name: "Condensation Plate", x: "80%", y: "35%" },
    { id: "water", name: "Water Channel", x: "80%", y: "65%" },
    { id: "storage", name: "Storage Tank", x: "50%", y: "80%" },
  ];

  return (
    <View className={cn("gap-4", className)}>
      {/* Blueprint canvas */}
      <View className="bg-background rounded-lg border-2 border-border shadow-skeuomorphic-lg p-4 overflow-hidden">
        {/* Engraved drafting board appearance */}
        <View className="h-64 bg-gradient-to-br from-surface via-background to-surface rounded-lg border border-border shadow-inset-light relative">
          {/* Grid background */}
          <View className="absolute inset-0 opacity-10">
            {[...Array(10)].map((_, i) => (
              <View
                key={`h-${i}`}
                className="absolute w-full h-px bg-foreground"
                style={{ top: `${i * 10}%` }}
              />
            ))}
            {[...Array(10)].map((_, i) => (
              <View
                key={`v-${i}`}
                className="absolute h-full w-px bg-foreground"
                style={{ left: `${i * 10}%` }}
              />
            ))}
          </View>

          {/* Blueprint components */}
          {components.map((component) => (
            <Pressable
              key={component.id}
              onPress={() => setSelectedComponent(component.id)}
              style={({ pressed }): ViewStyle => ({
                position: "absolute",
                left: component.x as any,
                top: component.y as any,
                opacity: pressed ? 0.8 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              })}
            >
              <View
                className={cn(
                  "w-12 h-12 rounded-lg border-2 items-center justify-center",
                  selectedComponent === component.id
                    ? "bg-primary border-primary shadow-skeuomorphic-md"
                    : "bg-surface border-border shadow-skeuomorphic-sm"
                )}
              >
                <View
                  className={cn(
                    "w-2 h-2 rounded-full",
                    selectedComponent === component.id ? "bg-background" : "bg-primary"
                  )}
                />
              </View>
            </Pressable>
          ))}

          {/* Airflow pathways (animated lines) */}
          <View className="absolute inset-0 opacity-30">
            <View className="absolute h-px bg-gradient-to-r from-transparent via-waterBlue to-transparent" style={{ top: "25%", left: 32, right: 32 }} />
            <View className="absolute h-px bg-gradient-to-r from-transparent via-waterBlue to-transparent" style={{ top: "50%", left: 32, right: 32 }} />
            <View className="absolute h-px bg-gradient-to-r from-transparent via-waterBlue to-transparent" style={{ top: "75%", left: 32, right: 32 }} />
          </View>
        </View>

        {/* Legend */}
        <View className="mt-4 pt-4 border-t border-border gap-2">
          <Text className="text-xs font-semibold text-foreground uppercase tracking-widest">
            Component Legend
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {components.map((component) => (
              <View key={component.id} className="flex-row items-center gap-1">
                <View className="w-2 h-2 rounded-full bg-primary" />
                <Text className="text-xs text-muted">{component.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Component details */}
      {selectedComponent && (
        <View className="bg-surface rounded-lg border border-border shadow-skeuomorphic-md p-4 gap-2">
          <View className="flex-row justify-between items-start">
            <Text className="text-sm font-semibold text-foreground">
              {components.find(c => c.id === selectedComponent)?.name}
            </Text>
            <Pressable onPress={() => setSelectedComponent(null)}>
              <Text className="text-lg text-muted">×</Text>
            </Pressable>
          </View>
          <Text className="text-xs text-muted leading-relaxed">
            This component is a critical part of the solar hydrogel panel system. It performs essential functions in the atmospheric water harvesting process.
          </Text>
        </View>
      )}
    </View>
  );
}
