import type { Matrix } from "../types/matrix";

export const createEmptyMatrix = (rows: number, cols: number): Matrix => ({
  rows,
  cols,
  data: Array(rows)
    .fill(0)
    .map(() => Array(cols).fill(0)),
});

export const matrixToString = (matrix: Matrix): string => {
  return matrix.data.map((row) => row.join("\t")).join("\n");
};

export const addMatrices = (a: Matrix, b: Matrix): Matrix => {
  if (a.rows !== b.rows || a.cols !== b.cols) {
    throw new Error("Matrices must have the same dimensions for addition");
  }

  const result = createEmptyMatrix(a.rows, a.cols);

  for (let i = 0; i < a.rows; i++) {
    for (let j = 0; j < a.cols; j++) {
      result.data[i][j] = a.data[i][j] + b.data[i][j];
    }
  }

  return result;
};

export const subtractMatrices = (a: Matrix, b: Matrix): Matrix => {
  if (a.rows !== b.rows || a.cols !== b.cols) {
    throw new Error("Matrices must have the same dimensions for subtraction");
  }

  const result = createEmptyMatrix(a.rows, a.cols);

  for (let i = 0; i < a.rows; i++) {
    for (let j = 0; j < a.cols; j++) {
      result.data[i][j] = a.data[i][j] - b.data[i][j];
    }
  }

  return result;
};

export const multiplyMatrices = (a: Matrix, b: Matrix): Matrix => {
  if (a.cols !== b.rows) {
    throw new Error(
      "Number of columns in first matrix must equal number of rows in second matrix"
    );
  }

  const result = createEmptyMatrix(a.rows, b.cols);

  for (let i = 0; i < a.rows; i++) {
    for (let j = 0; j < b.cols; j++) {
      let sum = 0;
      for (let k = 0; k < a.cols; k++) {
        sum += a.data[i][k] * b.data[k][j];
      }
      result.data[i][j] = sum;
    }
  }

  return result;
};

export const transposeMatrix = (matrix: Matrix): Matrix => {
  const result = createEmptyMatrix(matrix.cols, matrix.rows);

  for (let i = 0; i < matrix.rows; i++) {
    for (let j = 0; j < matrix.cols; j++) {
      result.data[j][i] = matrix.data[i][j];
    }
  }

  return result;
};

export const calculateDeterminant = (matrix: Matrix): number => {
  if (matrix.rows !== matrix.cols) {
    throw new Error("Matrix must be square to calculate determinant");
  }

  if (matrix.rows === 1) {
    return matrix.data[0][0];
  }

  if (matrix.rows === 2) {
    return (
      matrix.data[0][0] * matrix.data[1][1] -
      matrix.data[0][1] * matrix.data[1][0]
    );
  }

  let det = 0;
  for (let j = 0; j < matrix.cols; j++) {
    const minor = createEmptyMatrix(matrix.rows - 1, matrix.cols - 1);
    for (let i = 1; i < matrix.rows; i++) {
      for (let k = 0, col = 0; k < matrix.cols; k++) {
        if (k !== j) {
          minor.data[i - 1][col] = matrix.data[i][k];
          col++;
        }
      }
    }
    const sign = j % 2 === 0 ? 1 : -1;
    det += sign * matrix.data[0][j] * calculateDeterminant(minor);
  }

  return det;
};
