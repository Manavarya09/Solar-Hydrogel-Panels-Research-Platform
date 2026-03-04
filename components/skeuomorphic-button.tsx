import React from "react";
import { Pressable, Text, View, type PressableProps, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface SkeuomorphicButtonProps extends PressableProps {
  /**
   * Button label text
   */
  label: string;
  /**
   * Button variant: "primary" | "secondary" | "tertiary"
   */
  variant?: "primary" | "secondary" | "tertiary";
  /**
   * Button size: "sm" | "md" | "lg"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Tailwind className for the button
   */
  className?: string;
  /**
   * Tailwind className for the label text
   */
  labelClassName?: string;
}

/**
 * Skeuomorphic Button Component
 *
 * A pressable button with tactile appearance inspired by physical switches and controls.
 *
 * Usage:
 * ```tsx
 * <SkeuomorphicButton
 *   label="Start Simulation"
 *   variant="primary"
 *   onPress={() => console.log("Pressed")}
 * />
 * ```
 */
export function SkeuomorphicButton({
  label,
  variant = "primary",
  size = "md",
  className,
  labelClassName,
  onPress,
  ...props
}: SkeuomorphicButtonProps) {
  const variantClasses = {
    primary: "bg-primary",
    secondary: "bg-surface border border-border",
    tertiary: "bg-transparent",
  }[variant];

  const sizeClasses = {
    sm: "px-3 py-2",
    md: "px-4 py-3",
    lg: "px-6 py-4",
  }[size];

  const labelSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  }[size];

  const labelColorClasses = {
    primary: "text-background font-semibold",
    secondary: "text-foreground font-semibold",
    tertiary: "text-foreground font-semibold",
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }): ViewStyle => ({
        opacity: pressed ? 0.8 : 1,
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
      {...props}
    >
      <View
        className={cn(
          "rounded-lg",
          variantClasses,
          sizeClasses,
          "shadow-skeuomorphic-md",
          className
        )}
      >
        <Text
          className={cn(
            labelSizeClasses,
            labelColorClasses,
            "text-center",
            labelClassName
          )}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
