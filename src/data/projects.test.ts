import { describe, expect, it } from "vitest";
import { projects } from "./projects";
describe("projects", () => { it("uses unique slugs", () => expect(new Set(projects.map(p => p.slug)).size).toBe(projects.length)); it("does not publish a broken medical demo", () => expect(projects.find(p => p.slug === "allo-urgence-medical")?.liveUrl).toBeUndefined()); it("labels the marketplace as a prototype", () => expect(projects.find(p => p.slug === "artizan")?.isPrototype).toBe(true)); });
