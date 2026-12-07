import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Game } from "../index";
import { createAnswer } from "../../../utils/createAnswer";

vi.mock("../../../utils/createAnswer", () => ({
  createAnswer: vi.fn(),
}));

const getPegButtons = () =>
  screen
    .getAllByRole("button")
    .filter(
      (btn) =>
        !["Start Game", "Show Answer", "Show AI Solution"].includes(
          btn.textContent,
        ) && !btn.querySelector("img"),
    );

const getSubmitButton = () =>
  screen.getAllByRole("button").find((btn) => btn.querySelector("img"));

describe("Game", () => {
  beforeEach(() => {
    createAnswer.mockReturnValue(["red", "blue", "green", "purple"]);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("disables board pegs and AI solution before starting", () => {
    render(<Game />);

    expect(
      screen.getByRole("button", { name: "Show AI Solution" }),
    ).toBeDisabled();
    getPegButtons().forEach((peg) => expect(peg).toBeDisabled());
    expect(getSubmitButton()).toBeUndefined();
  });

  test("wins on first guess and locks all board pegs", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.click(screen.getByRole("button", { name: "Start Game" }));
    expect(screen.getByText("Game started!")).toBeInTheDocument();

    const pegs = getPegButtons();
    // Only row 0 (first 4 pegs) is enabled
    pegs.slice(0, 4).forEach((peg) => expect(peg).toBeEnabled());
    pegs.slice(4).forEach((peg) => expect(peg).toBeDisabled());
    expect(getSubmitButton()).toBeDisabled();

    // Select ["red", "blue", "green", "purple"]
    await user.click(pegs[0]); // red
    await user.click(pegs[1]);
    await user.click(pegs[1]); // blue
    await user.click(pegs[2]);
    await user.click(pegs[2]);
    await user.click(pegs[2]); // green
    await user.click(pegs[3]);
    await user.click(pegs[3]);
    await user.click(pegs[3]);
    await user.click(pegs[3]); // purple

    const submit = getSubmitButton();
    expect(submit).toBeEnabled();
    await user.click(submit);

    expect(screen.getByText("Congratulations")).toBeInTheDocument();
    expect(getSubmitButton()).toBeUndefined();
    getPegButtons().forEach((peg) => expect(peg).toBeDisabled());
  });

  test("ends game in loss after 9 wrong guesses", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.click(screen.getByRole("button", { name: "Start Game" }));

    for (let row = 0; row < 9; row++) {
      const pegs = getPegButtons();
      const rowStart = row * 4;
      // Submit ["red", "red", "red", "red"]
      for (let col = 0; col < 4; col++) {
        await user.click(pegs[rowStart + col]);
      }
      await user.click(getSubmitButton());
    }

    expect(screen.getByText("Game Over")).toBeInTheDocument();
    expect(getSubmitButton()).toBeUndefined();
    getPegButtons().forEach((peg) => expect(peg).toBeDisabled());
  });

  test("shows 1-row AI solution when naive initial guess hits answer", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.click(screen.getByRole("button", { name: "Start Game" }));
    await user.click(screen.getByRole("button", { name: "Show AI Solution" }));

    // Player board has rows 0..8; AI board has only row 0
    expect(screen.getAllByText("0")).toHaveLength(2);
    expect(screen.getAllByText("1")).toHaveLength(1);
  });

  test("shows 1-row AI solution when genetic random first guess hits answer", async () => {
    const user = userEvent.setup();
    render(<Game />);

    const [modelSelect] = screen.getAllByRole("combobox");
    await user.selectOptions(modelSelect, "Genetic algorithm");
    await user.click(screen.getByRole("button", { name: "Start Game" }));

    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0.01) // red
      .mockReturnValueOnce(0.21) // blue
      .mockReturnValueOnce(0.41) // green
      .mockReturnValueOnce(0.61); // purple

    await user.click(screen.getByRole("button", { name: "Show AI Solution" }));

    expect(screen.getAllByText("0")).toHaveLength(2);
    expect(screen.getAllByText("1")).toHaveLength(1);
  });

  test("hides revealed answer when starting a new game", async () => {
    const user = userEvent.setup();
    render(<Game />);

    await user.click(screen.getByRole("button", { name: "Start Game" }));
    const answerRow = screen.getByText("Answer:").nextElementSibling;
    const hiddenClasses = Array.from(answerRow.children).map(
      (el) => el.className,
    );

    await user.click(screen.getByRole("button", { name: "Show Answer" }));
    const revealedClasses = Array.from(answerRow.children).map(
      (el) => el.className,
    );
    expect(revealedClasses).not.toEqual(hiddenClasses);

    await user.click(screen.getByRole("button", { name: "Start Game" }));
    const resetClasses = Array.from(answerRow.children).map(
      (el) => el.className,
    );
    expect(resetClasses).toEqual(hiddenClasses);
  });
});
