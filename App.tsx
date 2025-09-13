import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState, useRef } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { useWebSocketStore } from "./src/store";
import { useShallow } from "zustand/shallow";
import PercentageDiagram from "./src/components/PercentageDiagram";

export default function App() {
  const sensorData = useWebSocketStore((s) => s.sensorData);
  const setSensorData = useWebSocketStore((s) => s.setSensorData);
  const [connected, setConnected] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (connected === true) {
      const socket = new WebSocket(
        "wss://s12j6x8bii.execute-api.eu-west-2.amazonaws.com/production/"
      );
      socketRef.current = socket;

      socket.onopen = () => {
        console.log("Connected!");
      };

      socket.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        console.log(msg);

        setSensorData(msg);
      };

      socket.onerror = (err) => {
        console.error("WebSocket error:", err);
      };

      socket.onclose = () => {
        console.warn("WebSocket closed");
      };

      return () => {
        console.log("CLOSSING SOCKET");
        socket.close();
      };
    }
  }, [connected]);
  const [switchOn, setSwitchOn] = useState(false);
  const toggleMotor = () => {
    const motorState = switchOn ? 0 : 1; // invert state
    const msg = {
      action: "sendMessage",
      topic: "esp32/aws-to-esp32",
      motorState,
    };

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(msg));
      console.log("📤 Sent:", msg);
    } else {
      console.warn("⏳ Socket not open, message not sent");
    }

    setSwitchOn(!switchOn);
  };

  return (
    <View style={styles.container}>
      <Switch value={switchOn} onValueChange={toggleMotor} />
      <Text>
        {"SOCKET"}
        <Switch
          value={connected}
          onValueChange={() => setConnected(!connected)}
        />
      </Text>

      <PercentageDiagram value={sensorData?.data?.soilMoistureLevel} size={200} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
