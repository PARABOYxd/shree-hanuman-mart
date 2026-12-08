import { describe, expect, it } from "vitest";
import { buildMetadata } from "@/lib/seo/metadata";

describe("page titles", () => {
  it("keeps the brand suffix on short titles", () => {
    expect(buildMetadata({ title: "Office Dismantling in Mumbai", description: "x", path: "/x" }).title).toBe("Office Dismantling in Mumbai");
  });

  it("drops the brand suffix when it would push the title past ~65 characters", () => {
    const title = "Warehouse Clearance — Dead Stock, Racking and Packaging";
    expect(buildMetadata({ title, description: "x", path: "/x" }).title).toEqual({ absolute: title });
  });
});
