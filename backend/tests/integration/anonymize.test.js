import { describe, test, expect } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";

const app = createApp();
const URL = "/api/cv/anonymize";

describe("POST /api/cv/anonymize", () => {
  test("given CV text with a name and an email when POST /api/cv/anonymize then returns 200 and hidden segments", async () => {
    // given
    const body = { text: "Jan Kowalski\njan@x.pl" };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(200);
    expect(res.body.segments).toEqual([
      { text: "Jan Kowalski", type: "fullName", label: "[IMIĘ I NAZWISKO]" },
      { text: "\n" },
      { text: "jan@x.pl", type: "email", label: "[EMAIL]" },
    ]);
  });

  test("given a body without text when POST /api/cv/anonymize then returns 400 CV_TEXT_MISSING", async () => {
    // given
    const body = {};

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "CV_TEXT_MISSING" });
  });

  test("given text longer than 50,000 characters when POST /api/cv/anonymize then returns 413 CV_TEXT_TOO_LONG", async () => {
    // given
    const body = { text: "a".repeat(50_001) };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: "CV_TEXT_TOO_LONG" });
  });

  test("given malformed JSON when POST /api/cv/anonymize then returns 400 INVALID_INPUT", async () => {
    // given
    const brokenJson = "{zly";

    // when
    const res = await request(app)
      .post(URL)
      .set("Content-Type", "application/json")
      .send(brokenJson);

    // then
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "INVALID_INPUT" });
  });

  test("given a body larger than 1 MB when POST /api/cv/anonymize then returns 413 PAYLOAD_TOO_LARGE", async () => {
    // given
    const body = { text: "a".repeat(1_100_000) };

    // when
    const res = await request(app).post(URL).send(body);

    // then
    expect(res.status).toBe(413);
    expect(res.body).toEqual({ error: "PAYLOAD_TOO_LARGE" });
  });
});
