import React from "react";
import { render } from "@testing-library/react";
import { describe, it } from "vitest";
import ThinkingIndicator from "./ThinkingIndicator";

describe("ThinkingIndicator", () => {
	it("renders without crashing", () => {
		render(<ThinkingIndicator />);
	});
});
