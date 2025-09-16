import TestSkia from "@/components/test-skia";
import { ThemedView } from "@/components/themed-view";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SkiaTabScreen() {
  const width = 256;
  const height = 256;
  const r = width * 0.33;
  return (
    <SafeAreaView>
      <ThemedView style={{ paddingHorizontal: 20 }}>
        <Text>{`This is a skia test component:`}</Text>
        <TestSkia width={width} height={height} r={r} />
      </ThemedView>
    </SafeAreaView>
  );
}
