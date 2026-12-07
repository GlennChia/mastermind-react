import { solveMastermindNaiveAlgo } from "../solveMastermindNaiveAlgo";
import { getMoveScore } from "../../utils/getMoveScore";
import { stateToColor } from "../../utils/stateToColor";

const generatePermutations = (items, length) => {
  if (length === 1) return items.map((item) => [item]);
  return items.flatMap((item) =>
    generatePermutations(
      items.filter((other) => other !== item),
      length - 1,
    ).map((rest) => [item, ...rest]),
  );
};

const assertValidSolution = (board, state, answer) => {
  expect(board.length).toBeGreaterThanOrEqual(1);
  expect(board.length).toBeLessThanOrEqual(50);
  expect(state).toHaveLength(board.length);
  expect(board[board.length - 1]).toEqual(answer);
  expect(state[state.length - 1]).toEqual(["black", "black", "black", "black"]);

  board.forEach((move, index) => {
    const [incorrect, semi, perfect] = getMoveScore(move, answer);
    expect(state[index]).toEqual(stateToColor(incorrect, semi, perfect));
    if (index < board.length - 1) {
      expect(perfect).toBeLessThan(4);
    }
    if (index > 0) {
      expect(move).not.toEqual(board[index - 1]);
    }
  });
};

describe("solveMastermindNaiveAlgo", () => {
  test("should be a function", () => {
    expect(typeof solveMastermindNaiveAlgo).toBe("function");
  });

  test.each([5, 6])(
    "should stop in 1 turn when initial guess matches answer (%i colors)",
    (numColors) => {
      const answer = ["red", "blue", "green", "purple"];
      const [board, state] = solveMastermindNaiveAlgo(answer, numColors);

      expect(board).toEqual([answer]);
      expect(state).toEqual([["black", "black", "black", "black"]]);
    },
  );

  test("should solve all 120 5-color unique combinations", () => {
    const colors5 = ["red", "blue", "green", "purple", "yellow"];
    const allAnswers = generatePermutations(colors5, 4);

    allAnswers.forEach((answer) => {
      const [board, state] = solveMastermindNaiveAlgo(answer, 5);
      assertValidSolution(board, state, answer);
    });
  });

  test("should solve all 360 6-color unique combinations", () => {
    const colors6 = ["red", "blue", "green", "purple", "yellow", "orange"];
    const allAnswers = generatePermutations(colors6, 4);

    allAnswers.forEach((answer) => {
      const [board, state] = solveMastermindNaiveAlgo(answer, 6);
      assertValidSolution(board, state, answer);
    });
  });

  test("should fall back to 6 colors when numColors is decremented", () => {
    const answer = ["red", "blue", "green", "orange"];
    const [board, state] = solveMastermindNaiveAlgo(answer, 5);

    assertValidSolution(board, state, answer);
  });
});
