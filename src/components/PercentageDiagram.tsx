import { Canvas, Circle } from "@shopify/react-native-skia";
import { StyleSheet, View, Text } from "react-native";

interface DonutCharProps {
  size: number;
  value?: number;
}

const PercentageDiagram = ({ size, value }: DonutCharProps) => {
  const radius = size * 0.5;
  const circleThickness = radius * 0.05;
  const circleFillGap = 0.05 * radius;
  const fillCircleMarging = circleThickness + circleFillGap;
  const fillCircleRadius = radius - fillCircleMarging;

  // Load a font (replace with your font file path if needed)

  return (
    <View style={{ width: size, height: size }}>
      {/* Skia canvas */}
      <Canvas style={StyleSheet.absoluteFill}>
        <Circle
          cx={radius}
          cy={radius}
          r={radius - circleThickness * 0.5}
          color="#1788CA"
          style="stroke"
          strokeWidth={circleThickness}
        />
        <Circle
          cx={radius}
          cy={radius}
          r={fillCircleRadius}
          color="#1788CA"
          style="fill"
        />
      </Canvas>

      {/* Overlayed RN Text */}
      <View style={[StyleSheet.absoluteFill, styles.center]}>
        <Text style={styles.text}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
});

export default PercentageDiagram;
