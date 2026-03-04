import React, { useEffect, useState } from "react";
import { View, Text, Pressable, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface SimulationAnimationProps {
  /**
   * Animation type: "night-absorption" | "day-release"
   */
  type: "night-absorption" | "day-release";
  /**
   * Whether animation is playing
   */
  isPlaying: boolean;
  /**
   * Animation speed multiplier (1x, 2x, 4x)
   */
  speed: number;
  /**
   * Callback to toggle play/pause
   */
  onPlayPause: () => void;
  /**
   * Callback to reset animation
   */
  onReset: () => void;
  /**
   * Callback to change speed
   */
  onSpeedChange: (speed: number) => void;
}

/**
 * Simulation Animation Component
 *
 * Displays animated visualization of night absorption or day release cycles.
 * Features particle animations and real-time metrics updates.
 *
 * Usage:
 * ```tsx
 * <SimulationAnimation
 *   type="night-absorption"
 *   isPlaying={isPlaying}
 *   speed={1}
 *   onPlayPause={() => setIsPlaying(!isPlaying)}
 *   onReset={() => reset()}
 *   onSpeedChange={(s) => setSpeed(s)}
 * />
 * ```
 */
export function SimulationAnimation({
  type,
  isPlaying,
  speed,
  onPlayPause,
  onReset,
  onSpeedChange,
}: SimulationAnimationProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (1 * speed) / 100;
        return newProgress > 100 ? 100 : newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const isNightAbsorption = type === "night-absorption";

  return (
    <View className="gap-4">
      {/* Animation container */}
      <View className="bg-surface rounded-lg border border-border shadow-skeuomorphic-md p-6 overflow-hidden">
        {/* Visualization area */}
        <View className="h-48 bg-gradient-to-b from-surface to-background rounded-lg border border-border mb-4 relative overflow-hidden">
          {isNightAbsorption ? (
            <>
              {/* Night Absorption: Moisture particles entering hydrogel */}
              <View className="absolute inset-0 items-center justify-center">
                {/* Hydrogel material representation */}
                <View className="w-24 h-32 bg-waterBlue rounded-lg opacity-40 border-2 border-waterBlue" />

                {/* Animated particles */}
                {[0, 1, 2, 3, 4].map((idx) => {
                  const delay = (idx * 20) % 100;
                  const particleProgress = (progress + delay) % 100;
                  const opacity = particleProgress < 50 ? 1 : 1 - (particleProgress - 50) / 50;

                  return (
                    <View
                      key={idx}
                      className="absolute w-2 h-2 rounded-full bg-waterBlue"
                      style={{
                        left: `${20 + idx * 15}%`,
                        top: `${100 - particleProgress}%`,
                        opacity,
                      }}
                    />
                  );
                })}
              </View>

              {/* Airflow visualization */}
              <View className="absolute top-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-waterBlue to-transparent opacity-50" />
            </>
          ) : (
            <>
              {/* Day Release: Solar heating and water collection */}
              <View className="absolute inset-0 items-center justify-center">
                {/* Solar heating glow */}
                <View
                  className="absolute w-32 h-32 rounded-full bg-primary opacity-20"
                  style={{
                    top: "-20%",
                    left: "50%",
                    marginLeft: -64,
                  }}
                />

                {/* Hydrogel material */}
                <View className="w-24 h-32 bg-primary rounded-lg opacity-30 border-2 border-primary" />

                {/* Vapor particles rising */}
                {[0, 1, 2, 3, 4].map((idx) => {
                  const delay = (idx * 20) % 100;
                  const particleProgress = (progress + delay) % 100;
                  const opacity = particleProgress > 50 ? 1 : particleProgress / 50;

                  return (
                    <View
                      key={idx}
                      className="absolute w-2 h-2 rounded-full bg-primary"
                      style={{
                        left: `${30 + idx * 10}%`,
                        top: `${80 - particleProgress}%`,
                        opacity,
                      }}
                    />
                  );
                })}

                {/* Condensation surface */}
                <View className="absolute top-8 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-waterBlue to-transparent opacity-60" />
              </View>
            </>
          )}
        </View>

        {/* Progress bar */}
        <View className="h-3 bg-surface rounded-full border border-border overflow-hidden shadow-inset-light mb-4">
          <View
            className={cn(
              "h-full rounded-full transition-all",
              isNightAbsorption ? "bg-waterBlue" : "bg-primary"
            )}
            style={{ width: `${progress}%` }}
          />
        </View>

        {/* Metrics display */}
        <View className="flex-row justify-between mb-4 gap-2">
          <View className="flex-1 bg-background rounded-lg p-3 border border-border">
            <Text className="text-xs text-muted uppercase tracking-widest">
              {isNightAbsorption ? "Saturation" : "Water Generated"}
            </Text>
            <Text className="text-lg font-bold text-foreground font-mono">
              {isNightAbsorption ? `${Math.round(progress)}%` : `${(progress / 100 * 5).toFixed(1)} L/m²`}
            </Text>
          </View>
          <View className="flex-1 bg-background rounded-lg p-3 border border-border">
            <Text className="text-xs text-muted uppercase tracking-widest">
              Progress
            </Text>
            <Text className="text-lg font-bold text-foreground font-mono">
              {Math.round(progress)}%
            </Text>
          </View>
        </View>
      </View>

      {/* Controls */}
      <View className="gap-3">
        {/* Play/Pause and Reset buttons */}
        <View className="flex-row gap-3">
          <Pressable
            onPress={onPlayPause}
            style={({ pressed }): ViewStyle => ({
              opacity: pressed ? 0.8 : 1,
              flex: 1,
            })}
          >
            <View className="bg-primary rounded-lg py-3 shadow-skeuomorphic-md">
              <Text className="text-center text-sm font-semibold text-background uppercase tracking-widest">
                {isPlaying ? "Pause" : "Play"}
              </Text>
            </View>
          </Pressable>

          <Pressable
            onPress={onReset}
            style={({ pressed }): ViewStyle => ({
              opacity: pressed ? 0.8 : 1,
            })}
          >
            <View className="bg-surface border border-border rounded-lg px-4 py-3 shadow-skeuomorphic-md">
              <Text className="text-center text-sm font-semibold text-foreground uppercase tracking-widest">
                Reset
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Speed selector */}
        <View className="gap-2">
          <Text className="text-xs text-muted uppercase tracking-widest">
            Speed: {speed}x
          </Text>
          <View className="flex-row gap-2">
            {[1, 2, 4].map((s) => (
              <Pressable
                key={s}
                onPress={() => onSpeedChange(s)}
                style={({ pressed }): ViewStyle => ({
                  opacity: pressed ? 0.8 : 1,
                  flex: 1,
                })}
              >
                <View
                  className={cn(
                    "rounded-lg py-2 border shadow-skeuomorphic-sm",
                    speed === s
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  )}
                >
                  <Text
                    className={cn(
                      "text-center text-sm font-semibold uppercase tracking-widest",
                      speed === s ? "text-background" : "text-foreground"
                    )}
                  >
                    {s}x
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
