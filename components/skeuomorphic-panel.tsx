import React from "react";
import { View, type ViewProps } from "react-native";
import { cn } from "@/lib/utils";

export interface SkeuomorphicPanelProps extends ViewProps {
  /**
   * Tailwind className for the panel content
   */
  className?: string;
  /**
   * Shadow depth: "sm" | "md" | "lg"
   */
  depth?: "sm" | "md" | "lg";
  /**
   * Optional label for the panel (engraved style)
   */
  label?: string;
  /**
   * Children content
   */
  children?: React.ReactNode;
}

/**
 * Skeuomorphic Panel Component
 *
 * A metal panel design with realistic shadows, depth, and tactile appearance.
 * Inspired by high-end scientific instruments and engineering dashboards.
 *
 * Usage:
 * ```tsx
 * <SkeuomorphicPanel label="Water Production" depth="md">
 *   <Text className="text-2xl font-bold text-foreground">4.2 L/m²</Text>
 * </SkeuomorphicPanel>
 * ```
 */
export function SkeuomorphicPanel({
  className,
  depth = "md",
  label,
  children,
  style,
  ...props
}: SkeuomorphicPanelProps) {
  const shadowClass = {
    sm: "shadow-skeuomorphic-sm",
    md: "shadow-skeuomorphic-md",
    lg: "shadow-skeuomorphic-lg",
  }[depth];

  return (
    <View
      className={cn(
        "rounded-lg bg-surface border border-border",
        shadowClass,
        "p-4",
        className
      )}
      style={style}
      {...props}
    >
      {label && (
        <View className="mb-3 pb-3 border-b border-border">
          <Text className="text-xs font-semibold text-muted uppercase tracking-widest">
            {label}
          </Text>
        </View>
      )}
      {children}
    </View>
  );
}

// Import Text at the end to avoid circular dependency
import { Text } from "react-native";
