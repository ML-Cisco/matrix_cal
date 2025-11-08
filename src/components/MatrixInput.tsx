import type React from "react";
import { TextField, Box, Typography, Paper } from "@mui/material";
import type { Matrix } from "../types/matrix";

interface MatrixInputProps {
  matrix: Matrix;
  onChange: (matrix: Matrix) => void;
  label: string;
}

const MatrixInput: React.FC<MatrixInputProps> = ({
  matrix,
  onChange,
  label,
}) => {
  const handleCellChange = (row: number, col: number, value: string) => {
    const newData = matrix.data.map((r) => [...r]);
    const numValue = value === "" ? 0 : parseFloat(value);
    newData[row][col] = isNaN(numValue) ? 0 : numValue;

    onChange({
      ...matrix,
      data: newData,
    });
  };

  const handleDimensionChange = (rows: number, cols: number) => {
    const newMatrix = {
      rows,
      cols,
      data: Array(rows)
        .fill(0)
        .map((_, i) =>
          Array(cols)
            .fill(0)
            .map((_, j) =>
              i < matrix.rows && j < matrix.cols ? matrix.data[i][j] : 0
            )
        ),
    };
    onChange(newMatrix);
  };

  return (
    <Paper elevation={2} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        {label}
      </Typography>

      <Box sx={{ mb: 2 }}>
        <TextField
          label="Rows"
          type="number"
          value={matrix.rows}
          onChange={(e) => {
            const rows = parseInt(e.target.value);
            handleDimensionChange(
              isNaN(rows) || rows < 1 ? 1 : rows,
              matrix.cols
            );
          }}
          sx={{ mr: 1, width: 80 }}
          inputProps={{ min: 1, max: 6 }}
        />
        <TextField
          label="Columns"
          type="number"
          value={matrix.cols}
          onChange={(e) => {
            const cols = parseInt(e.target.value);
            handleDimensionChange(
              matrix.rows,
              isNaN(cols) || cols < 1 ? 1 : cols
            );
          }}
          sx={{ width: 80 }}
          inputProps={{ min: 1, max: 6 }}
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 1,
          gridTemplateColumns: `repeat(${matrix.cols}, 1fr)`,
        }}
      >
        {matrix.data.map((row, i) =>
          row.map((cell, j) => (
            <TextField
              key={`${i}-${j}`}
              type="number"
              value={cell.toString()}
              onChange={(e) => handleCellChange(i, j, e.target.value)}
              sx={{ width: "100%" }}
              size="small"
            />
          ))
        )}
      </Box>
    </Paper>
  );
};

export default MatrixInput;
