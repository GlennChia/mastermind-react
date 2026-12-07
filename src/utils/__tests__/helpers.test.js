import { sample } from "../sample";
import { createAnswer } from "../createAnswer";
import { colorsToIndex } from "../colorsToIndex";
import { predictionToColor } from "../predictionToColor";
import { COLORS_INDEX, INDEX_COLORS } from "../../constants/constants";

describe("sample", () => {
  test("returns unique elements without mutating input", () => {
    const source = [1, 2, 3, 4, 5];
    const result = sample(source, 4);

    expect(source).toEqual([1, 2, 3, 4, 5]);
    expect(result).toHaveLength(4);
    expect(new Set(result).size).toBe(4);
    result.forEach((item) => expect(source).toContain(item));
  });

  test("clamps count to array bounds", () => {
    expect(sample([1, 2], 5)).toHaveLength(2);
    expect(sample([1, 2], 0)).toEqual([]);
    expect(sample([1, 2], -1)).toEqual([]);
  });
});

describe("createAnswer", () => {
  test("returns requested number of unique colors from pool", () => {
    const colors = ["red", "blue", "green", "purple", "yellow"];
    const answer = createAnswer(colors, 4);

    expect(answer).toHaveLength(4);
    expect(new Set(answer).size).toBe(4);
    answer.forEach((color) => expect(colors).toContain(color));
  });
});

describe("color index conversions", () => {
  test("round-trips between colors and indices", () => {
    const colors = ["purple", "yellow", "blue", "red"];
    const indices = colorsToIndex(colors, COLORS_INDEX);

    expect(indices).toEqual([3, 4, 1, 0]);
    expect(predictionToColor(indices, INDEX_COLORS)).toEqual(colors);
  });
});
