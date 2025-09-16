import { Canvas, Circle, Group } from "@shopify/react-native-skia";

type Props = {
  width: number;
  height: number;
  r: number;
};

export default function TestSkia({ width, height, r }: Props) {
  return (
    <Canvas testID="canvas" style={{ width, height }}>
      <Group blendMode="multiply">
        <Circle cx={r} cy={r} r={r} color="cyan" />
        <Circle cx={width - r} cy={r} r={r} color="magenta" />
        <Circle cx={width / 2} cy={width - r} r={r} color="yellow" />
      </Group>
    </Canvas>
  );
}
