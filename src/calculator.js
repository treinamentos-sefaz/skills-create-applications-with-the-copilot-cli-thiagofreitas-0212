// Operações suportadas: addition (+), subtraction (-), multiplication (*), division (/).
const operations = {
  addition: (left, right) => left + right,
  subtraction: (left, right) => left - right,
  multiplication: (left, right) => left * right,
  division: (left, right) => left / right,
};

const operationAliases = {
  "+": "addition",
  "-": "subtraction",
  "*": "multiplication",
  "/": "division",
};

function calculate(operation, left, right) {
  const resolvedOperation = Object.hasOwn(operationAliases, operation)
    ? operationAliases[operation]
    : operation;
  const calculation = Object.hasOwn(operations, resolvedOperation)
    ? operations[resolvedOperation]
    : undefined;

  if (!calculation) {
    throw new Error(
      "Operação inválida. Use addition, subtraction, multiplication ou division (ou +, -, * ou /).",
    );
  }

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error("Os operandos devem ser números finitos.");
  }

  if (resolvedOperation === "division" && right === 0) {
    throw new Error("Não é possível dividir por zero.");
  }

  const result = calculation(left, right);
  if (!Number.isFinite(result)) {
    throw new Error("O resultado está fora do intervalo numérico suportado.");
  }

  return result;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length !== 3 || args.some((argument) => argument.trim() === "")) {
    console.error(
      "Uso: node src/calculator.js <operação> <número1> <número2>\n" +
        "Operações: addition, subtraction, multiplication, division (ou +, -, * e /).",
    );
    process.exitCode = 1;
    return;
  }

  const [operation, leftText, rightText] = args;
  const left = Number(leftText);
  const right = Number(rightText);

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    console.error("Os operandos devem ser números finitos.");
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(operation, left, right));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate };
