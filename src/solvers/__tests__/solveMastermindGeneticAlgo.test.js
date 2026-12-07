import { solveMastermindGeneticAlgo } from "../solveMastermindGeneticAlgo";
import { getMoveScore } from "../../utils/getMoveScore";
import { stateToColor } from "../../utils/stateToColor";

const assertValidSolution = (board, state, answer) => {
  expect(board.length).toBeGreaterThanOrEqual(1);
  expect(board.length).toBeLessThanOrEqual(20);
  expect(state).toHaveLength(board.length);
  expect(board[board.length - 1]).toEqual(answer);
  expect(state[state.length - 1]).toEqual(["black", "black", "black", "black"]);

  board.forEach((move, index) => {
    expect(move).toHaveLength(4);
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

describe("solveMastermindGeneticAlgo", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("should be a function", () => {
    expect(typeof solveMastermindGeneticAlgo).toBe("function");
  });

  test("should stop in 1 turn when random first guess hits answer (5 colors)", () => {
    const answer = ["red", "blue", "green", "purple"];
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0.01) // 0 -> red
      .mockReturnValueOnce(0.21) // 1 -> blue
      .mockReturnValueOnce(0.41) // 2 -> green
      .mockReturnValueOnce(0.61); // 3 -> purple

    const [board, state] = solveMastermindGeneticAlgo(answer, 5);

    expect(board).toEqual([answer]);
    expect(state).toEqual([["black", "black", "black", "black"]]);
  });

  test("should stop in 1 turn when random first guess hits answer (6 colors)", () => {
    const answer = ["red", "blue", "green", "orange"];
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0.01) // 0 -> red
      .mockReturnValueOnce(0.2) // 1 -> blue
      .mockReturnValueOnce(0.4) // 2 -> green
      .mockReturnValueOnce(0.9); // 5 -> orange

    const [board, state] = solveMastermindGeneticAlgo(answer, 6);

    expect(board).toEqual([answer]);
    expect(state).toEqual([["black", "black", "black", "black"]]);
  });

  test("should solve 5-color combinations", () => {
    const testCases = [
      ["red", "blue", "green", "purple"],
      ["yellow", "red", "blue", "green"],
    ];

    testCases.forEach((answer) => {
      const [board, state] = solveMastermindGeneticAlgo(answer, 5);
      assertValidSolution(board, state, answer);
    });
  });

  test("should solve 6-color combinations", () => {
    const testCases = [
      ["red", "blue", "green", "purple"],
      ["yellow", "orange", "blue", "red"],
      ["green", "purple", "yellow", "blue"],
    ];

    testCases.forEach((answer) => {
      const [board, state] = solveMastermindGeneticAlgo(answer, 6);
      assertValidSolution(board, state, answer);
    });
  });

  test("should fall back to 6 colors when numColors is decremented", () => {
    const answer = ["red", "blue", "green", "orange"];
    const [board, state] = solveMastermindGeneticAlgo(answer, 5);

    assertValidSolution(board, state, answer);
  });
});
