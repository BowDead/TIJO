import { describe, test, expect } from "vitest";
import { detectCvKind } from "../../src/utils/file-type.js";
import {
  InvalidInputError,
  UnsupportedFileTypeError,
} from "../../src/errors/domain-errors.js";

const DOCX_HEADER = Buffer.from([0x50, 0x4b, 0x03, 0x04]);

describe("detectCvKind", () => {
  test("given a .PDF file with a PDF signature when detectCvKind then returns pdf", () => {
    // given
    const buffer = Buffer.from("%PDF-1.4");

    // when
    const result = detectCvKind("cv.PDF", buffer);

    // then
    expect(result).toBe("pdf");
  });

  test("given a .pdf file without a PDF signature when detectCvKind then throws FILE_NOT_PDF", () => {
    // given
    const buffer = Buffer.from("hello");

    // when
    const act = () => detectCvKind("cv.pdf", buffer);

    // then
    expect(act).toThrow(InvalidInputError);
    expect(act).toThrow(expect.objectContaining({ code: "FILE_NOT_PDF" }));
  });

  test("given a .txt file when detectCvKind then throws FILE_UNSUPPORTED", () => {
    // given
    const buffer = Buffer.from("x");

    // when
    const act = () => detectCvKind("cv.txt", buffer);

    // then
    expect(act).toThrow(UnsupportedFileTypeError);
    expect(act).toThrow(expect.objectContaining({ code: "FILE_UNSUPPORTED" }));
  });
});
