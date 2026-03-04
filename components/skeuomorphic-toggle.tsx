import React from "react";
import { Pressable, View, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface SkeuomorphicToggleProps {
  /**
   * Toggle state
   */
  value: boolean;
  /**
   * Callback when toggle changes
   */
  onValueChange: (value: boolean) => void;
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Skeuomorphic Toggle Component
 *
 * A physical switch appearance with smooth animation.
 * Inspired by aircraft and engineering control panels.
 *
 * Usage:
 * ```tsx
 * const [isOn, setIsOn] = useState(false);
 * <SkeuomorphicToggle value={isOn} onValueChange={setIsOn} />
 * ```
 */
export function SkeuomorphicToggle({
  value,
  onValueChange,
  className,
}: SkeuomorphicToggleProps) {
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      style={({ pressed }): ViewStyle => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View
        className={cn(
          "w-14 h-8 rounded-full border-2 border-border shadow-skeuomorphic-md",
          value ? "bg-success" : "bg-surface",
          className
        )}
      >
        {/* Toggle thumb */}
        <View
          className={cn(
            "w-6 h-6 rounded-full bg-foreground shadow-skeuomorphic-md transition-all",
            value ? "ml-auto mr-1 mt-0.5" : "ml-1 mt-0.5"
          )}
        />
      </View>
    </Pressable>
  );
}
