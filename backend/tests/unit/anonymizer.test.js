import { describe, test, expect } from "vitest";
import {
  anonymize,
  guessFullName,
} from "../../src/services/anonymizer/anonymizer.service.js";

describe("anonymize", () => {
  test("given text with a PESEL number when anonymize then replaces it with the [PESEL] label", () => {
    // given
    const text = "PESEL: 90010112345";

    // when
    const segments = anonymize(text);

    // then
    expect(segments).toEqual([
      { text: "PESEL: " },
      { text: "90010112345", type: "pesel", label: "[PESEL]" },
    ]);
  });

  test("given text with a +48 phone number when anonymize then replaces it with the [TELEFON] label", () => {
    // given
    const text = "Tel: +48 600 700 800";

    // when
    const segments = anonymize(text);

    // then
    expect(segments).toEqual([
      { text: "Tel: " },
      { text: "+48 600 700 800", type: "phone", label: "[TELEFON]" },
    ]);
  });

  test("given text with GitHub and LinkedIn links when anonymize then distinguishes both link types", () => {
    // given
    const text = "https://github.com/jankowalski i linkedin.com/in/jan";

    // when
    const segments = anonymize(text);

    // then
    expect(segments).toEqual([
      {
        text: "https://github.com/jankowalski",
        type: "githubLink",
        label: "[LINK GITHUB]",
      },
      { text: " i " },
      {
        text: "linkedin.com/in/jan",
        type: "linkedinLink",
        label: "[LINK LINKEDIN]",
      },
    ]);
  });
});
