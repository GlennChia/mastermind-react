import React from "react";
import classes from "./index.module.css";
import colorClasses from "../../../../styles/colors.module.css";
import tick from "../../../../assets/tick.png";

export const Row = ({
  row,
  rowNumber,
  setRow,
  currentIndex,
  lockRow,
  state,
  gameStart,
  winStatus,
  loseStatus,
  colors,
}) => {
  const isRowActive =
    rowNumber === currentIndex &&
    Boolean(gameStart) &&
    !winStatus &&
    !loseStatus;
  const toggleColors = (index) => {
    const tempSelection = [...row];
    const colorIndex =
      tempSelection[index] === "default"
        ? -1
        : colors.indexOf(tempSelection[index]);
    const newColorIndex = (colorIndex + 1) % colors.length;
    tempSelection[index] = colors[newColorIndex];
    setRow(tempSelection);
  };
  return (
    <div className={classes.Row}>
      <div className={classes.RowNumber}>{rowNumber}</div>
      {row.map((select, index) => (
        <button
          key={index}
          onClick={() => toggleColors(index)}
          disabled={!isRowActive}
          className={[classes.Circle, colorClasses[select]].join(" ")}
        />
      ))}
      <div>
        <div
          className={[classes.SmallCircle, colorClasses[state[0]]].join(" ")}
        />
        <div
          className={[classes.SmallCircle, colorClasses[state[1]]].join(" ")}
        />
      </div>
      <div>
        <div
          className={[classes.SmallCircle, colorClasses[state[2]]].join(" ")}
        />
        <div
          className={[classes.SmallCircle, colorClasses[state[3]]].join(" ")}
        />
      </div>
      {isRowActive ? (
        <button
          onClick={() => {
            lockRow();
          }}
          disabled={row.includes("default")}
          className={[classes.Circle, classes.ButtonGreen].join(" ")}
        >
          <img src={tick} alt="Submit guess" className={classes.Image} />
        </button>
      ) : null}
    </div>
  );
};
