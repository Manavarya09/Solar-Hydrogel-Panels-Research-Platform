import { ScrollView, Text, View } from "react-native";
import { useState } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { SkeuomorphicPanel } from "@/components/skeuomorphic-panel";
import { SkeuomorphicGauge } from "@/components/skeuomorphic-gauge";
import { SkeuomorphicButton } from "@/components/skeuomorphic-button";
import { TabNavigation } from "@/components/tab-navigation";
import { AnimatedGauge } from "@/components/animated-gauge";
import { ModuleCard } from "@/components/module-card";
import { SimulationAnimation } from "@/components/simulation-animation";
import { InspectionDrawer } from "@/components/inspection-drawer";
import { MaterialCard } from "@/components/material-card";
import { ArchitecturalRender } from "@/components/architectural-render";
import { BlueprintViewer } from "@/components/blueprint-viewer";
import { TimelinePhase } from "@/components/timeline-phase";

/**
 * Home Screen - Solar Hydrogel Panels Research Platform
 *
 * Premium skeuomorphic interface for atmospheric water harvesting system control.
 * Features animated gauges, system architecture visualization, and simulation cycles.
 */
export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState("overview");
  const [waterProduction, setWaterProduction] = useState(4.2);
  const [solarIntensity, setSolarIntensity] = useState(72);
  const [humidityCapture, setHumidityCapture] = useState(85);
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const [nightAnimationPlaying, setNightAnimationPlaying] = useState(false);
  const [nightAnimationSpeed, setNightAnimationSpeed] = useState(1);
  const [dayAnimationPlaying, setDayAnimationPlaying] = useState(false);
  const [dayAnimationSpeed, setDayAnimationSpeed] = useState(1);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "System Architecture" },
    { id: "night-absorption", label: "Night Absorption" },
    { id: "day-release", label: "Day Release" },
    { id: "materials", label: "Materials" },
    { id: "performance", label: "Performance" },
    { id: "applications", label: "Applications" },
    { id: "prototype", label: "Prototype" },
    { id: "roadmap", label: "Roadmap" },
  ];

  const modules = [
    { id: "hydrogel", name: "Hydrogel Absorption Layer", desc: "Super absorbent polymer networks", color: "blue" as const },
    { id: "solar", name: "Solar Heating Layer", desc: "Efficient solar absorbing surfaces", color: "amber" as const },
    { id: "vapor", name: "Vapor Transfer Channel", desc: "Optimized vapor pathways", color: "blue" as const },
    { id: "condensation", name: "Condensation Surface", desc: "Precision cooling plate", color: "blue" as const },
    { id: "collection", name: "Water Collection Channel", desc: "Gravity-fed collection system", color: "blue" as const },
    { id: "storage", name: "Storage Tank", desc: "Sealed water reservoir", color: "green" as const },
    { id: "uv", name: "UV Sterilization Module", desc: "Advanced water purification", color: "green" as const },
  ];

  const moduleSpecs: Record<string, Record<string, string>> = {
    hydrogel: {
      "Absorption Rate": "2.5 L/kg",
      "Density": "0.8 g/cm3",
      "Operating Temp": "-10 to 60C",
      "Lifespan": "10+ years",
    },
    solar: {
      "Absorption Rate": "95%",
      "Emissivity": "0.15",
      "Operating Temp": "20 to 80C",
      "Efficiency": "92%",
    },
    vapor: {
      "Flow Rate": "0.5 L/min",
      "Pressure Drop": "2 kPa",
      "Material": "Aluminum",
      "Insulation": "Foam",
    },
    condensation: {
      "Surface Area": "0.5 m2",
      "Cooling Rate": "50 W",
      "Material": "Copper",
      "Efficiency": "88%",
    },
    collection: {
      "Capacity": "5 L/day",
      "Flow Rate": "1 L/min",
      "Material": "Food-grade plastic",
      "Slope": "15 degrees",
    },
    storage: {
      "Capacity": "500 L",
      "Material": "Stainless steel",
      "Pressure": "1 atm",
      "Insulation": "Thermal",
    },
    uv: {
      "Power": "10 W",
      "Wavelength": "254 nm",
      "Flow Rate": "5 L/min",
      "Efficiency": "99.9%",
    },
  };

  const selectedModuleData = selectedModule ? modules.find(m => m.id === selectedModule) : null;

  return (
    <ScreenContainer containerClassName="bg-background">
      {/* Header */}
      <View className="px-4 py-4 border-b border-border">
        <Text className="text-2xl font-bold text-foreground">
          Solar Hydrogel Panels
        </Text>
        <Text className="text-sm text-muted mt-1">
          Premium Research Platform
        </Text>
      </View>

      {/* Tab Navigation */}
      <TabNavigation
        tabs={tabs}
        activeTabId={activeTab}
        onTabPress={setActiveTab}
      />

      {/* Content Area */}
      <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
        {activeTab === "overview" && (
          <View className="p-4 gap-4">
            {/* Hero Control Panel */}
            <SkeuomorphicPanel
              label="System Status"
              depth="lg"
              className="gap-4"
            >
              {/* Status Indicators */}
              <View className="flex-row justify-between">
                <View className="gap-1">
                  <Text className="text-xs text-muted uppercase tracking-widest">
                    Status
                  </Text>
                  <Text className="text-lg font-bold text-success">Active</Text>
                </View>
                <View className="gap-1">
                  <Text className="text-xs text-muted uppercase tracking-widest">
                    Phase
                  </Text>
                  <Text className="text-lg font-bold text-primary">Day</Text>
                </View>
                <View className="gap-1">
                  <Text className="text-xs text-muted uppercase tracking-widest">
                    Temp
                  </Text>
                  <Text className="text-lg font-bold text-foreground">
                    42C
                  </Text>
                </View>
              </View>
            </SkeuomorphicPanel>

            {/* Gauges Grid */}
            <View className="gap-4">
              <AnimatedGauge
                label="Water Production"
                value={waterProduction}
                max={5}
                unit="L/m2"
                color="blue"
              />

              <AnimatedGauge
                label="Solar Heat Intensity"
                value={solarIntensity}
                max={100}
                unit="W/m2"
                color="amber"
              />

              <AnimatedGauge
                label="Humidity Capture"
                value={humidityCapture}
                max={100}
                unit="%"
                color="green"
              />
            </View>

            {/* Reservoir Level */}
            <SkeuomorphicPanel label="Reservoir Level" depth="md">
              <View className="gap-3">
                <View className="h-16 bg-surface rounded-lg border border-border shadow-inset-light overflow-hidden">
                  <View
                    className="bg-waterBlue rounded-lg transition-all"
                    style={{ height: "68%", width: "100%" }}
                  />
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-sm text-foreground font-mono">
                    68%
                  </Text>
                  <Text className="text-sm text-muted">
                    340 L / 500 L
                  </Text>
                </View>
              </View>
            </SkeuomorphicPanel>

            {/* Quick Actions */}
            <View className="gap-2 pt-2">
              <SkeuomorphicButton
                label="Explore System Architecture"
                variant="primary"
                size="md"
                onPress={() => setActiveTab("architecture")}
              />
              <SkeuomorphicButton
                label="Start Simulation"
                variant="secondary"
                size="md"
                onPress={() => setActiveTab("night-absorption")}
              />
            </View>
          </View>
        )}

        {activeTab === "architecture" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="System Architecture" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                The Solar Hydrogel Panel system consists of 7 integrated layers working in harmony to capture atmospheric water and convert it to usable fresh water.
              </Text>
              <View className="gap-3">
                {modules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    name={module.name}
                    description={module.desc}
                    color={module.color}
                    onPress={() => setSelectedModule(module.id)}
                  />
                ))}
              </View>
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "night-absorption" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Night Absorption Cycle" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                During nighttime, the hydrogel material absorbs atmospheric moisture through passive adsorption. The humidity capture rate increases as temperature drops and relative humidity rises.
              </Text>
              <SimulationAnimation
                type="night-absorption"
                isPlaying={nightAnimationPlaying}
                speed={nightAnimationSpeed}
                onPlayPause={() => setNightAnimationPlaying(!nightAnimationPlaying)}
                onReset={() => setNightAnimationPlaying(false)}
                onSpeedChange={setNightAnimationSpeed}
              />
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "day-release" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Day Release Cycle" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                During daytime, solar heating causes water vapor to be released from the hydrogel. The vapor rises, condenses on the cooling plate, and flows into the collection channel.
              </Text>
              <SimulationAnimation
                type="day-release"
                isPlaying={dayAnimationPlaying}
                speed={dayAnimationSpeed}
                onPlayPause={() => setDayAnimationPlaying(!dayAnimationPlaying)}
                onReset={() => setDayAnimationPlaying(false)}
                onSpeedChange={setDayAnimationSpeed}
              />
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "materials" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Materials Engineering" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                Advanced materials science enables superior atmospheric water harvesting performance.
              </Text>
              <View className="gap-3">
                <MaterialCard
                  name="Hydrogels"
                  description="Super absorbent polymer networks optimized for desert humidity performance"
                  properties={{
                    "Absorption Rate": "2.5 L/kg",
                    "Density": "0.8 g/cm3",
                    "Operating Range": "-10 to 60C",
                    "Lifespan": "10+ years",
                  }}
                  color="blue"
                />
                <MaterialCard
                  name="Metal Organic Frameworks"
                  description="Ultra-high adsorption capability for enhanced water capture efficiency"
                  properties={{
                    "Adsorption Rate": "3.2 L/kg",
                    "Pore Size": "5-20 Angstrom",
                    "Surface Area": "3000+ m2/g",
                    "Selectivity": "98%",
                  }}
                  color="green"
                />
                <MaterialCard
                  name="Thermal Materials"
                  description="Solar absorbing surfaces for efficient heat transfer and vapor release"
                  properties={{
                    "Absorption": "95%",
                    "Emissivity": "0.15",
                    "Operating Temp": "20 to 80C",
                    "Efficiency": "92%",
                  }}
                  color="amber"
                />
              </View>
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "performance" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Performance Metrics" depth="lg" className="gap-4">
              <AnimatedGauge
                label="Water Output"
                value={4.2}
                max={5}
                unit="L/m2/day"
                color="blue"
              />
              <AnimatedGauge
                label="System Efficiency"
                value={78}
                max={100}
                unit="%"
                color="green"
              />
              <AnimatedGauge
                label="Solar Energy Input"
                value={72}
                max={100}
                unit="W/m2"
                color="amber"
              />
              <AnimatedGauge
                label="Carbon Reduction"
                value={45}
                max={100}
                unit="kg CO2/year"
                color="green"
              />
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "applications" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Real-World Applications" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                Solar hydrogel panels are designed for diverse real-world applications across residential, agricultural, and emergency scenarios.
              </Text>
              <View className="gap-3">
                <ArchitecturalRender
                  name="Residential Rooftops"
                  description="Solar hydrogel panels integrated into residential roof systems for household water supply"
                  waterProduction="50-100 L/day"
                  considerations={[
                    "Roof load capacity: 50 kg/m2",
                    "Weather resistance: IP67 rated",
                    "Installation: Flush-mounted or tilted",
                    "Maintenance: Annual cleaning required",
                  ]}
                />
                <ArchitecturalRender
                  name="Greenhouses"
                  description="Integrated greenhouse systems with water harvesting for irrigation"
                  waterProduction="100-200 L/day"
                  considerations={[
                    "Humidity control: 60-80% RH optimal",
                    "Temperature range: 15-35C",
                    "Condensation management",
                    "Integration with drip irrigation",
                  ]}
                />
                <ArchitecturalRender
                  name="Remote Desert Installations"
                  description="Autonomous water harvesting systems for remote desert communities"
                  waterProduction="200-500 L/day"
                  considerations={[
                    "Solar panel efficiency: 92%+",
                    "Storage capacity: 1000+ L",
                    "Dust mitigation: Self-cleaning surfaces",
                    "Durability: 10+ year lifespan",
                  ]}
                />
                <ArchitecturalRender
                  name="Emergency Water Systems"
                  description="Rapid deployment systems for disaster relief and humanitarian aid"
                  waterProduction="50-150 L/day"
                  considerations={[
                    "Portability: Lightweight design",
                    "Quick deployment: 2-4 hours",
                    "Water purification: UV sterilization",
                    "Scalability: Modular units",
                  ]}
                />
              </View>
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "prototype" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Prototype Design" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                Interactive CAD-style blueprint showing the complete panel system architecture with component interactions and airflow pathways.
              </Text>
              <BlueprintViewer />
            </SkeuomorphicPanel>
          </View>
        )}

        {activeTab === "roadmap" && (
          <View className="p-4 gap-4">
            <SkeuomorphicPanel label="Implementation Roadmap" depth="lg" className="gap-4">
              <Text className="text-sm text-muted leading-relaxed">
                A comprehensive four-phase roadmap guiding the development from research through field testing.
              </Text>
              <View className="gap-3">
                <TimelinePhase
                  phaseNumber={1}
                  title="Research and Material Selection"
                  description="Conduct comprehensive research on hydrogel materials, MOFs, and thermal materials. Evaluate performance characteristics and select optimal materials for prototype development."
                  duration="6 months"
                  milestones={[
                    "Material evaluation and testing",
                    "Supplier identification and qualification",
                    "Performance benchmarking",
                    "Cost analysis and optimization",
                  ]}
                />
                <TimelinePhase
                  phaseNumber={2}
                  title="Engineering Design and Simulation"
                  description="Design the complete panel system using CAD software. Conduct thermal and fluid dynamics simulations to optimize performance and efficiency."
                  duration="8 months"
                  milestones={[
                    "System architecture design",
                    "Thermal modeling and simulation",
                    "CFD analysis for airflow optimization",
                    "Component specification and sourcing",
                  ]}
                />
                <TimelinePhase
                  phaseNumber={3}
                  title="Prototype Fabrication"
                  description="Build and assemble the first prototype unit. Conduct laboratory testing to validate design assumptions and performance metrics."
                  duration="6 months"
                  milestones={[
                    "Component manufacturing",
                    "Assembly and integration",
                    "Laboratory performance testing",
                    "Design refinement and iteration",
                  ]}
                />
                <TimelinePhase
                  phaseNumber={4}
                  title="Field Testing in Desert Conditions"
                  description="Deploy prototype in desert environment for real-world performance validation. Collect data and optimize for production deployment."
                  duration="12 months"
                  milestones={[
                    "Field site preparation",
                    "Long-term performance monitoring",
                    "Environmental durability testing",
                    "Production readiness assessment",
                  ]}
                />
              </View>
            </SkeuomorphicPanel>
          </View>
        )}
      </ScrollView>

      {/* Inspection Drawer */}
      {selectedModuleData && (
        <InspectionDrawer
          isOpen={selectedModule !== null}
          onClose={() => setSelectedModule(null)}
          title={selectedModuleData.name}
          description={`The ${selectedModuleData.name} is a critical component of the Solar Hydrogel Panel system. It performs essential functions in the atmospheric water harvesting process.`}
          specs={moduleSpecs[selectedModule || ""]}
        />
      )}
    </ScreenContainer>
  );
}
