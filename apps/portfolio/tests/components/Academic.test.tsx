import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Academic, yearGpa } from "@/components/Academic";
import type { YearRecord } from "@/lib/schemas";

const L = (s: string) => ({ vi: s, en: s });
const year = (over: Partial<YearRecord> = {}): YearRecord => ({
  grade: L("Grade 1"),
  subjects: [
    { subject: L("Math"), score: "10" },
    { subject: L("Science"), score: "9" },
  ],
  honors: [],
  ...over,
});

describe("yearGpa", () => {
  it("averages the numeric subject scores", () => {
    expect(yearGpa(year())).toBe("9.5");
  });

  it("keeps whole averages clean", () => {
    expect(
      yearGpa(year({ subjects: [{ subject: L("Math"), score: "10" }] })),
    ).toBe("10");
  });

  it("ignores qualitative (T/Đ) subjects", () => {
    const y = year({
      subjects: [
        { subject: L("Math"), score: "9" },
        { subject: L("PE"), level: "T" },
      ],
    });
    expect(yearGpa(y)).toBe("9");
  });

  it("prefers a stated GPA over the computed mean", () => {
    expect(yearGpa(year({ gpa: "9.8" }))).toBe("9.8");
  });

  it("returns null when no subject carries a score", () => {
    expect(yearGpa(year({ subjects: [{ subject: L("PE"), level: "Đ" }] }))).toBe(
      null,
    );
  });
});

describe("Academic", () => {
  it("renders a GPA row per year", () => {
    const html = renderToStaticMarkup(
      <Academic data={[year({ grade: L("Grade 2"), gpa: "9.2" }), year()]} />,
    );
    expect(html).toContain("GPA");
    expect(html).toContain("9.2");
    expect(html).toContain("9.5");
  });
});
