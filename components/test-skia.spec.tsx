/**
 * @jest-environment @shopify/react-native-skia/jestEnv.mjs
 */
import React from "react";
import { cleanup, render } from "@testing-library/react-native";
import TestSkia from "./test-skia";

describe("test-skia component", () => {
  afterEach(() => {
    cleanup();
  });

  it("Renders", () => {
    const { findByTestId } = render(
      <TestSkia width={100} height={100} r={32} />,
    );
    expect(findByTestId("canvas")).toBeDefined();
  });
});
