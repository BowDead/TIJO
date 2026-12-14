import { describe, test, expect } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";

const app = createApp();
const URL = "/api/cv/ats-score";

describe("POST /api/cv/ats-score", () => {
  test("given CV text without a job description when POST /api/cv/ats-score then returns the general score with 7 criteria", async () => {
    // given
    const body = {
      text: "Jan Kowalski\njan@x.pl\nUmiejętności\nReact, Docker",
    };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      score: 20,
      generalScore: 20,
      rating: "poor",
      keywordMatch: null,
    });
    expect(res.body.criteria.map((criterion) => criterion.id)).toEqual([
      "contact",
      "sections",
      "length",
      "skills",
      "achievements",
      "actionVerbs",
      "structure",
    ]);
  });

  test("given a CV and a job description with 3 technologies when POST /api/cv/ats-score then combines the general score and keyword match 70/30", async () => {
    // given
    const body = {
      text: "Umiejętności\nReact, Docker",
      jobDescription: "React, Docker, Kubernetes",
    };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(200);
    expect(res.body.generalScore).toBe(14);
    expect(res.body.score).toBe(30);
    expect(res.body.keywordMatch).toEqual({
      score: 67,
      matched: ["React", "Docker"],
      missing: ["Kubernetes"],
    });
  });

  test("given a job description longer than 20,000 characters when POST /api/cv/ats-score then returns 413 JOB_DESCRIPTION_TOO_LONG", async () => {
    // given
    const body = { text: "x", jobDescription: "a".repeat(20_001) };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(413);
    expect(res.body).toEqual({
      error: "JOB_DESCRIPTION_TOO_LONG",
      params: { max: 20_000 },
    });
  });

  test("given a job description of only spaces when POST /api/cv/ats-score then skips keyword matching", async () => {
    // given
    const body = { text: "x", jobDescription: "   " };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(200);
    expect(res.body.keywordMatch).toBeNull();
    expect(res.body.score).toBe(res.body.generalScore);
  });
});
