import { describe, expect, it } from "vitest";

import { formatTimeAgo } from "./formatters";

const timestampNow = new Date().toISOString();

describe("formatTimeAgo", () => {
  it("Returns formatted string with just now", () => {
    expect(formatTimeAgo(timestampNow)).toBe("Just now");
  });
});

const now = new Date();

const minusOneHour = new Date(now.getTime() - 60 * 60 * 1000);

describe("formatTimeAgo", () => {
  it("Returns formatted string with 1h ago", () => {
    expect(formatTimeAgo(minusOneHour.toString())).toBe("1h ago");
  });
});

const minus15Minutes = new Date(Date.now() - 15 * 60 * 1000).toISOString();

describe("formatTimeAgo", () => {
  it("Returns formatted string with 1h ago", () => {
    expect(formatTimeAgo(minus15Minutes.toString())).toBe("15 min ago");
  });
});

const plusOneHour = new Date(now.getTime() + 60 * 60 * 1000);

describe("formatTimeAgo", () => {
  it("Returns formatted string with Just now for incorrect time in the future", () => {
    expect(formatTimeAgo(plusOneHour.toString())).toBe("Just now");
  });
});

describe("formatTimeAgo", () => {
  it("Returns empty string for incorrect time", () => {
    expect(formatTimeAgo("a")).toBe("");
  });
});

describe("formatTimeAgo", () => {
  it("Returns empty string for incorrect time", () => {
    expect(formatTimeAgo("06-082024 19:12")).toBe("");
  });
});
