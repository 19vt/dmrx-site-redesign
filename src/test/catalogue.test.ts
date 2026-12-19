import { describe, expect, it } from "vitest";
import { filterServices } from "@/lib/catalogue";
describe("Service catalogue", () => {
  it("filters services by their selected category", () => {
    expect(filterServices("", "Tools").map((service) => service.name)).toEqual([
      "Mail inboxes",
      "SMS numbers",
      "Verification",
    ]);
  });
  it("matches search text regardless of case or surrounding spaces", () => {
    expect(filterServices("  MAIL  ", "All").map((service) => service.name)).toEqual([
      "Mail inboxes",
    ]);
  });
  it("combines the selected category and search", () => {
    expect(filterServices("Mail", "Modules")).toEqual([]);
  });
});
