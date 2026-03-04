import React from "react";
import { ScrollView, Pressable, Text, View, type ViewStyle } from "react-native";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  icon?: string;
}

export interface TabNavigationProps {
  /**
   * Array of tab items
   */
  tabs: TabItem[];
  /**
   * Currently active tab ID
   */
  activeTabId: string;
  /**
   * Callback when tab is pressed
   */
  onTabPress: (tabId: string) => void;
  /**
   * Optional className
   */
  className?: string;
}

/**
 * Tab Navigation Component
 *
 * Instrument-style tabs with tactile appearance.
 * Inspired by scientific instrument interfaces.
 *
 * Usage:
 * ```tsx
 * const tabs = [
 *   { id: "overview", label: "Overview" },
 *   { id: "architecture", label: "System Architecture" },
 * ];
 * <TabNavigation
 *   tabs={tabs}
 *   activeTabId={activeTab}
 *   onTabPress={setActiveTab}
 * />
 * ```
 */
export function TabNavigation({
  tabs,
  activeTabId,
  onTabPress,
  className,
}: TabNavigationProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className={cn("border-b border-border", className)}
      contentContainerStyle={{ paddingHorizontal: 12 }}
    >
      <View className="flex-row gap-2 py-3">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;

          return (
            <Pressable
              key={tab.id}
              onPress={() => onTabPress(tab.id)}
              style={({ pressed }): ViewStyle => ({
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <View
                className={cn(
                  "px-4 py-2 rounded-lg border transition-all",
                  isActive
                    ? "bg-primary border-primary shadow-skeuomorphic-sm"
                    : "bg-surface border-border shadow-inset-light"
                )}
              >
                <Text
                  className={cn(
                    "text-sm font-semibold uppercase tracking-widest",
                    isActive ? "text-background" : "text-foreground"
                  )}
                >
                  {tab.label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
