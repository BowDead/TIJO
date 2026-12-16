import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import { createApp } from "../../src/app.js";
import { makePdf } from "../helpers/make-pdf.js";

const app = createApp();
const URL = "/api/cv/parse";

function upload(content, fileName, field = "file") {
  return request(app).post(URL).attach(field, Buffer.from(content), fileName);
}

describe("POST /api/cv/parse", () => {
  beforeEach(() => {
    // The server logs parsing errors – in tests this is just noise
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  test("given a .txt file when POST /api/cv/parse then returns 415 FILE_UNSUPPORTED", async () => {
    // given
    const content = "hello";

    // when
    const res = await upload(content, "cv.txt");

    // then
    expect(res.status).toBe(415);
    expect(res.body).toEqual({ error: "FILE_UNSUPPORTED" });
  });

  test("given an empty .pdf file when POST /api/cv/parse then returns 400 FILE_EMPTY", async () => {
    // given
    const content = Buffer.alloc(0);

    // when
    const res = await upload(content, "cv.pdf");

    // then
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "FILE_EMPTY" });
  });

  test("given a file larger than 10 MB when POST /api/cv/parse then returns 413 FILE_TOO_LARGE", async () => {
    // given
    const content = Buffer.alloc(11 * 1024 * 1024);

    // when
    const res = await upload(content, "cv.pdf");

    // then
    expect(res.status).toBe(413);
    expect(res.body).toEqual({
      error: "FILE_TOO_LARGE",
      params: { maxMb: 10 },
    });
  });

  test("given a valid PDF with text when POST /api/cv/parse then returns the text and stats", async () => {
    // given
    const content = makePdf("Jan Kowalski jan@x.pl");

    // when
    const res = await upload(content, "cv.pdf");

    // then
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      kind: "pdf",
      text: "Jan Kowalski jan@x.pl",
      pageCount: 1,
      stats: { characters: 21, words: 3 },
    });
  });
});
