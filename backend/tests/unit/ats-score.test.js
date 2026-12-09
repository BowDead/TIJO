import { describe, test, expect } from "vitest";
import {
  combineScores,
  ratingFor,
  scoreCv,
} from "../../src/services/ats/ats-score.service.js";
import {
  InputTooLargeError,
  InvalidInputError,
} from "../../src/errors/domain-errors.js";

describe("combineScores", () => {
  test("given no keyword match score when combineScores then returns the general score", () => {
    // given
    const generalScore = 70;

    // when
    const result = combineScores(generalScore, null);

    // then
    expect(result).toBe(70);
  });
});

describe("scoreCv – job description validation", () => {
  test("given a job description that is a number when scoreCv then throws INVALID_INPUT", () => {
    // given
    const jobDescription = 123;

    // when
    const act = () => scoreCv("CV", jobDescription);

    // then
    expect(act).toThrow(InvalidInputError);
    expect(act).toThrow(expect.objectContaining({ code: "INVALID_INPUT" }));
  });

  test("given a job description longer than 20,000 characters when scoreCv then throws JOB_DESCRIPTION_TOO_LONG", () => {
    // given
    const jobDescription = "a".repeat(20_001);

    // when
    const act = () => scoreCv("CV", jobDescription);

    // then
    expect(act).toThrow(InputTooLargeError);
    expect(act).toThrow(
      expect.objectContaining({
        code: "JOB_DESCRIPTION_TOO_LONG",
        params: { max: 20_000 },
      }),
    );
  });
});
