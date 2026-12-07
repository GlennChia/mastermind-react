import React, { useState } from "react";
import classes from "./index.module.css";
import { Controls } from "../../components/Controls";
import { Board } from "../../components/Board";
import { INDEX_COLORS } from "../../constants/constants";
import { createAnswer } from "../../utils/createAnswer";
import { getMoveScore } from "../../utils/getMoveScore";
import { stateToColor } from "../../utils/stateToColor";
import { solveMastermindNaiveAlgo } from "../../solvers/solveMastermindNaiveAlgo";
import { solveMastermindGeneticAlgo } from "../../solvers/solveMastermindGeneticAlgo";

const MODELS = ["Naive", "Genetic algorithm"];
const ALL_COLORS = Object.values(INDEX_COLORS);
const COLOR_OPTIONS = {
  5: ALL_COLORS.slice(0, 5),
  6: ALL_COLORS,
};
const BOARD_ROWS = 9;
const CODE_LENGTH = 4;
const HIDDEN_COLORS = Array(CODE_LENGTH).fill("default");
const createEmptyGrid = () =>
  Array.from({ length: BOARD_ROWS }, () => [...HIDDEN_COLORS]);

export const Game = () => {
  const [model, setModel] = useState(MODELS[0]);
  const [answer, setAnswer] = useState(HIDDEN_COLORS);
  const [answerVisible, setAnswerVisible] = useState(false);
  const [userBoard, setUserBoard] = useState(createEmptyGrid);
  const [userState, setUserState] = useState(createEmptyGrid);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [gameStart, setGameStart] = useState(false);
  const [winStatus, setWinStatus] = useState(false);
  const [loseStatus, setLoseStatus] = useState(false);
  const [aiBoard, setAiBoard] = useState(createEmptyGrid);
  const [aiState, setAiState] = useState(createEmptyGrid);
  const [numColors, setNumColors] = useState(5);
  const [colors, setColors] = useState(COLOR_OPTIONS[5]);

  const startGame = () => {
    const createdAnswer = createAnswer(colors, CODE_LENGTH);
    setGameStart(true);
    setAnswerVisible(false);
    setWinStatus(false);
    setLoseStatus(false);
    setCurrentIndex(0);
    setUserBoard(createEmptyGrid());
    setUserState(createEmptyGrid());
    setAnswer(createdAnswer);
    setAiBoard(createEmptyGrid());
    setAiState(createEmptyGrid());
  };

  const setTotalColors = (numColors) => {
    setNumColors(numColors);
    setColors(COLOR_OPTIONS[numColors]);
  };

  const showAnswer = () => {
    setAnswerVisible(!answerVisible);
  };

  const showAiAnswer = () => {
    switch (model) {
      case "Naive": {
        let [naiveAiBoard, naiveAiState] = solveMastermindNaiveAlgo(
          answer,
          numColors,
        );
        setAiBoard(naiveAiBoard);
        setAiState(naiveAiState);
        break;
      }
      case "Genetic algorithm": {
        let [geneticAlgoBoard, geneticAlgoState] = solveMastermindGeneticAlgo(
          answer,
          numColors,
        );
        setAiBoard(geneticAlgoBoard);
        setAiState(geneticAlgoState);
        break;
      }
      default: {
        let [defaultAiBoard, defaultAiState] = solveMastermindNaiveAlgo(
          answer,
          numColors,
        );
        setAiBoard(defaultAiBoard);
        setAiState(defaultAiState);
      }
    }
  };

  const setRow = (rowValue) => {
    const tempBoard = [...userBoard];
    tempBoard[currentIndex] = rowValue;
    setUserBoard(tempBoard);
  };

  const lockRow = () => {
    const newIndex = currentIndex + 1;
    const [incorrect, semi, perfect] = getMoveScore(
      userBoard[currentIndex],
      answer,
    );
    let stateColor = stateToColor(incorrect, semi, perfect);
    const tempState = [...userState];
    tempState[currentIndex] = stateColor;
    setUserState(tempState);
    if (perfect === 4) {
      setWinStatus(true);
    } else if (newIndex >= userBoard.length) {
      setLoseStatus(true);
    }
    setCurrentIndex(newIndex);
  };

  return (
    <div className={classes.App}>
      <header className={classes.Appheader}>
        <Board
          colors={colors}
          board={userBoard}
          setRow={setRow}
          currentIndex={currentIndex}
          lockRow={lockRow}
          state={userState}
          gameStart={gameStart}
          winStatus={winStatus}
          loseStatus={loseStatus}
        />
        <Controls
          setModel={setModel}
          models={MODELS}
          answer={answer}
          startGame={startGame}
          showAnswer={showAnswer}
          answerVisible={answerVisible}
          hidden_colors={HIDDEN_COLORS}
          gameStart={gameStart}
          winStatus={winStatus}
          loseStatus={loseStatus}
          showAiAnswer={showAiAnswer}
          setTotalColors={setTotalColors}
        />
        <Board colors={colors} board={aiBoard} state={aiState} />
      </header>
    </div>
  );
};
