import React from "react";
import { View, Text, Pressable, ScrollView, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface InspectionDrawerProps {
  /**
   * Whether the drawer is visible
   */
  isOpen: boolean;
  /**
   * Callback to close the drawer
   */
  onClose: () => void;
  /**
   * Module title
   */
  title: string;
  /**
   * Module description
   */
  description: string;
  /**
   * Module specifications (key-value pairs)
   */
  specs?: Record<string, string>;
  /**
   * Children content
   */
  children?: React.ReactNode;
}

/**
 * Inspection Drawer Component
 *
 * A slide-up drawer that displays detailed technical information about system modules.
 * Inspired by engineering inspection panels.
 *
 * Usage:
 * ```tsx
 * <InspectionDrawer
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Hydrogel Absorption Layer"
 *   description="Super absorbent polymer networks..."
 *   specs={{ "Absorption Rate": "2.5 L/kg", "Density": "0.8 g/cm³" }}
 * />
 * ```
 */
export function InspectionDrawer({
  isOpen,
  onClose,
  title,
  description,
  specs,
  children,
}: InspectionDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <Pressable
        onPress={onClose}
        style={({ pressed }): ViewStyle => ({
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          opacity: pressed ? 0.7 : 0.5,
          zIndex: 40,
        })}
      />

      {/* Drawer panel */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-surface border-t-2 border-border rounded-t-2xl shadow-skeuomorphic-lg"
        style={{
          maxHeight: "80%",
          zIndex: 50,
        }}
      >
        {/* Header */}
        <View className="border-b border-border px-4 py-4">
          <View className="flex-row justify-between items-start gap-4">
            <View className="flex-1 gap-1">
              <Text className="text-lg font-bold text-foreground">
                {title}
              </Text>
              <Text className="text-xs text-muted uppercase tracking-widest">
                Technical Inspection
              </Text>
            </View>
            <Pressable
              onPress={onClose}
              style={({ pressed }): ViewStyle => ({
                opacity: pressed ? 0.6 : 1,
              })}
            >
              <Text className="text-2xl text-foreground font-bold">×</Text>
            </Pressable>
          </View>
        </View>

        {/* Content */}
        <ScrollView className="flex-1 px-4 py-4">
          {/* Description */}
          <Text className="text-sm text-muted leading-relaxed mb-4">
            {description}
          </Text>

          {/* Specifications */}
          {specs && Object.keys(specs).length > 0 && (
            <View className="gap-3 mb-4">
              <Text className="text-sm font-semibold text-foreground uppercase tracking-widest">
                Specifications
              </Text>
              {Object.entries(specs).map(([key, value], idx) => (
                <View
                  key={idx}
                  className="flex-row justify-between items-center py-2 border-b border-border"
                >
                  <Text className="text-sm text-muted">{key}</Text>
                  <Text className="text-sm font-semibold text-foreground font-mono">
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Custom children */}
          {children}
        </ScrollView>

        {/* Footer action */}
        <View className="border-t border-border px-4 py-4">
          <Pressable
            onPress={onClose}
            style={({ pressed }): ViewStyle => ({
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <View className="bg-primary rounded-lg py-3 shadow-skeuomorphic-md">
              <Text className="text-center text-sm font-semibold text-background uppercase tracking-widest">
                Close Inspection
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </>
  );
}
