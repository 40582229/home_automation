import { create } from "zustand";
interface Message {
  data: {
    connectionId: string;
    soilMoistureLevel: number;
  };
  timestamp: number;
  topic: string;
}
interface WebsocketState {
  sensorData: Message | null;
  setSensorData: (sensorData: Message) => void;
}
// Define the store
export const useWebSocketStore = create<WebsocketState>((set) => ({
  sensorData: null,
  setSensorData: (sensorData: Message) => set(() => ({ sensorData })),
}));
