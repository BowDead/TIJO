import { describe, test, expect } from "vitest";
import { detectSkills } from "../../src/services/skills/skill-detector.service.js";
import { detectSections } from "../../src/services/ats/section-detector.js";
import { findActionVerbs } from "../../src/services/ats/action-verbs.js";
import { matchKeywords } from "../../src/services/ats/keyword-match.js";

const names = (skills) => skills.map((skill) => skill.name);

describe("detectSkills", () => {
  test("given text with JavaScript when detectSkills then does not detect Java separately", () => {
    // given
    const text = "Znam JavaScript";

    // when
    const result = names(detectSkills(text));

    // then
    expect(result).toEqual(["JavaScript"]);
  });

  test("given correctly cased TypeScript when detectSkills then detects TypeScript", () => {
    // given
    const text = "TypeScript";

    // when
    const result = names(detectSkills(text));

    // then
    expect(result).toEqual(["TypeScript"]);
  });

  describe("detectSections", () => {
    test("given section headings and a long line with a section name when detectSections then returns only sections from headings", () => {
      // given
      const text = [
        "DOŚWIADCZENIE ZAWODOWE",
        "x",
        "Wykształcenie:",
        "Umiejętności",
        "To jest długa linia o doświadczeniu w pracy z ludźmi",
      ].join("\n");

      // when
      const result = [...detectSections(text)];

      // then
      expect(result).toEqual(["experience", "education", "skills"]);
    });
  });
});
