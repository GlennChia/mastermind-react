/**
 * Returns an array with details about incorrect, correctColorWrongLocation, and correctColorLocation
 *
 * @param {number[]|string[]} input - user entered array that is compared to the answer
 * @param {number[]|string[]} answer - target array
 * @return {number[]} - scores associated to the current input
 *
 * @example
 *
 *     prediction = [2, 4, 1, 3]
 *     answer = [3, 4, 1, 0]
 *     getMoveScore(prediction, answer)
 */
export const getMoveScore = (input, answer) => {
  let correctColorLocation = 0;
  const unmatchedInput = [];
  const unmatchedAnswer = [];
  // correct color correct location
  for (let i = 0; i < answer.length; i++) {
    if (input[i] === answer[i]) {
      correctColorLocation += 1;
    } else {
      unmatchedInput.push(input[i]);
      unmatchedAnswer.push(answer[i]);
    }
  }
  // correct color wrong location (match one-to-one so duplicates aren't overcounted)
  let correctColorWrongLocation = 0;
  for (let i = 0; i < unmatchedAnswer.length; i++) {
    const matchIndex = unmatchedInput.indexOf(unmatchedAnswer[i]);
    if (matchIndex !== -1) {
      correctColorWrongLocation += 1;
      unmatchedInput.splice(matchIndex, 1);
    }
  }
  const incorrect =
    answer.length - correctColorWrongLocation - correctColorLocation;
  return [incorrect, correctColorWrongLocation, correctColorLocation];
};
