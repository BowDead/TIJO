import { describe, test, expect } from "vitest";
import { anonymize } from "../../src/services/anonymizer/anonymizer.service.js";
import { lengthCriterion } from "../../src/services/ats/criteria/length.criterion.js";
import { contactCriterion } from "../../src/services/ats/criteria/contact.criterion.js";
import { sectionsCriterion } from "../../src/services/ats/criteria/sections.criterion.js";
import { skillsCriterion } from "../../src/services/ats/criteria/skills.criterion.js";
import { structureCriterion } from "../../src/services/ats/criteria/structure.criterion.js";
import { countQuantifiedLines } from "../../src/services/ats/criteria/achievements.criterion.js";
import { roundedScore } from "../../src/services/ats/criteria/score-utils.js";

describe("length criterion", () => {
  test("given a CV with not enough words when lengthCriterion.evaluate then gives 3 points", () => {
    // given
    const words = 100;

    // when
    const result = lengthCriterion.evaluate({ words });

    // then
    expect(result.score).toBe(3);
  });
  test("given a CV with amount of words withing ideal range when lengthCriterion.evaluate then gives 10 points", () => {
    // given
    const words = 500;

    // when
    const result = lengthCriterion.evaluate({ words });

    // then
    expect(result.score).toBe(10);
  });
  test("given a CV with too much words when lengthCriterion.evaluate then gives 3 points", () => {
    // given
    const words = 1500;

    // when
    const result = lengthCriterion.evaluate({ words });

    // then
    expect(result.score).toBe(3);
  });
});
