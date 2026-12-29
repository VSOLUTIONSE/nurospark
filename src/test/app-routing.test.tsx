import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    ["/courses", "/courses/"],
    ["/counsellors", "/counsellors/"],
    ["/about", "/about"],
    ["/assessments", "/assessments/"],
    ["/contact", "/contact"],
    ["/insights", "/insights/"],
    ["/career-assessment", "/career-assessment"],
    ["/courses/diploma-in-psychotherapy", "/courses/$slug"],
    ["/counsellors/kriti-kamal", "/counsellors/$slug"],
    ["/assessments/9", "/assessments/$id"],
    ["/insights/why-do-we-overthink-at-night", "/insights/$slug"],
  ])("has its own page for %s", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});
