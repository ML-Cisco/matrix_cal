import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Card,
  CardContent,
  TextField,
} from "@mui/material";
import {
  createEmptyMatrix,
  addMatrices,
  subtractMatrices,
  multiplyMatrices,
  transposeMatrix,
  calculateDeterminant,
} from "./utils/matrixOperations";
import MatrixInput from "./components/MatrixInput";
import type { Matrix, Operation } from "./types/matrix";

function App() {
  const [matrixA, setMatrixA] = useState<Matrix>(createEmptyMatrix(2, 2));
  const [matrixB, setMatrixB] = useState<Matrix>(createEmptyMatrix(2, 2));
  const [operation, setOperation] = useState<Operation>("add");
  const [result, setResult] = useState<Matrix | number | null>(null);
  const [error, setError] = useState<string>("");

  const handleCalculate = () => {
    setError("");
    setResult(null);

    try {
      switch (operation) {
        case "add":
          setResult(addMatrices(matrixA, matrixB));
          break;
        case "subtract":
          setResult(subtractMatrices(matrixA, matrixB));
          break;
        case "multiply":
          setResult(multiplyMatrices(matrixA, matrixB));
          break;
        case "transpose":
          setResult(transposeMatrix(matrixA));
          break;
        case "determinant":
          setResult(calculateDeterminant(matrixA));
          break;
        default:
          throw new Error("Unknown operation");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    }
  };

  const renderResult = () => {
    if (result === null) return null;

    if (typeof result === "number") {
      const formatNumber = (num: number): string => {
        return parseFloat(num.toFixed(4)).toString();
      };
      return (
        <Typography variant="h5" sx={{ textAlign: "center", py: 2 }}>
          Determinant: {formatNumber(result)}
        </Typography>
      );
    }

    const formatNumber = (num: number): string => {
      // Format to 4 decimal places, remove trailing zeros
      return parseFloat(num.toFixed(4)).toString();
    };

    return (
      <Box
        sx={{
          display: "grid",
          gap: 1,
          gridTemplateColumns: `repeat(${result.cols}, 1fr)`,
          maxWidth: "fit-content",
          mx: "auto",
        }}
      >
        {result.data.map((row, i) =>
          row.map((cell, j) => (
            <TextField
              key={`${i}-${j}`}
              value={formatNumber(cell)}
              InputProps={{
                readOnly: true,
              }}
              sx={{
                "& .MuiInputBase-input": {
                  textAlign: "center",
                  fontWeight: "bold",
                },
              }}
              size="small"
            />
          ))
        )}
      </Box>
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Matrix Operation Calculator
      </Typography>
      ``
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {/* Operation Selection */}
        <Paper sx={{ p: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Operation</InputLabel>
            <Select
              value={operation}
              label="Operation"
              onChange={(e) => {
                setOperation(e.target.value as Operation);
                setResult(null);
                setError("");
              }}
            >
              <MenuItem value="add">Addition (A + B)</MenuItem>
              <MenuItem value="subtract">Subtraction (A - B)</MenuItem>
              <MenuItem value="multiply">Multiplication (A × B)</MenuItem>
              <MenuItem value="transpose">Transpose (Aᵀ)</MenuItem>
              <MenuItem value="determinant">Determinant (det A)</MenuItem>
            </Select>
          </FormControl>
        </Paper>

        {/* Matrices Input */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
          }}
        >
          <Box
            sx={{
              flex:
                operation === "transpose" || operation === "determinant"
                  ? 1
                  : { xs: 1, md: "1 1 50%" },
              minWidth: 0,
            }}
          >
            <MatrixInput
              matrix={matrixA}
              onChange={setMatrixA}
              label="Matrix A"
            />
          </Box>

          {operation !== "transpose" && operation !== "determinant" && (
            <Box sx={{ flex: { xs: 1, md: "1 1 50%" }, minWidth: 0 }}>
              <MatrixInput
                matrix={matrixB}
                onChange={setMatrixB}
                label="Matrix B"
              />
            </Box>
          )}
        </Box>

        {/* Calculate Button */}
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            size="large"
            onClick={handleCalculate}
            sx={{ px: 4 }}
          >
            Calculate
          </Button>
        </Box>

        {/* Error Display */}
        {error && <Alert severity="error">{error}</Alert>}

        {/* Result Display */}
        {result !== null && (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Result
              </Typography>
              {renderResult()}
            </CardContent>
          </Card>
        )}
      </Box>
    </Container>
  );
}

export default App;
