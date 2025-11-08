export interface Matrix {
  rows: number;
  cols: number;
  data: number[][];
}

export type Operation =
  | "add"
  | "subtract"
  | "multiply"
  | "transpose"
  | "determinant";
