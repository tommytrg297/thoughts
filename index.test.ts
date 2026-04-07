import { describe, expect, test } from "bun:test";
import { buildManagerOneOnOneDoc, getBeastMessage } from "./index";

describe("thoughts", () => {
  test("returns beast copy for known aliases", () => {
    expect(getBeastMessage("tommytrg")).toBe("BIGGEST BEAST OF ALL TIME");
  });

  test("returns fallback copy for unknown aliases", () => {
    expect(getBeastMessage("unknown")).toContain("not a beast");
  });

  test("builds the 1:1 document content", () => {
    expect(buildManagerOneOnOneDoc("shaker", "2026-04-07")).toEqual({
      fileName: "1:1 shaker Document.md",
      content: "# 1:1 shaker Document\n\n## 2026-04-07 - Initial presentation and chat\n",
    });
  });
});
