const { calculate, modulo, power, squareRoot } = require("../calculator");

describe("addition", () => {
  test.each([["addition"], ["+"]])("2 + 3 = 5 (%s)", (op) => {
    expect(calculate(op, 2, 3)).toBe(5);
  });

  test("números negativos", () => {
    expect(calculate("+", -2, -3)).toBe(-5);
    expect(calculate("+", -2, 3)).toBe(1);
  });

  test("zero é o elemento neutro", () => {
    expect(calculate("+", 7, 0)).toBe(7);
  });

  test("números decimais", () => {
    expect(calculate("+", 0.5, 0.25)).toBe(0.75);
    expect(calculate("+", 0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe("subtraction", () => {
  test.each([["subtraction"], ["-"]])("10 - 4 = 6 (%s)", (op) => {
    expect(calculate(op, 10, 4)).toBe(6);
  });

  test("resultado negativo", () => {
    expect(calculate("-", 4, 10)).toBe(-6);
  });

  test("subtrair negativo", () => {
    expect(calculate("-", 5, -3)).toBe(8);
  });

  test("subtrair de si mesmo resulta em zero", () => {
    expect(calculate("-", 9, 9)).toBe(0);
  });
});

describe("multiplication", () => {
  test.each([["multiplication"], ["*"]])("45 * 2 = 90 (%s)", (op) => {
    expect(calculate(op, 45, 2)).toBe(90);
  });

  test("multiplicação por zero", () => {
    expect(calculate("*", 123, 0)).toBe(0);
  });

  test("sinais negativos", () => {
    expect(calculate("*", -4, 3)).toBe(-12);
    expect(calculate("*", -4, -3)).toBe(12);
  });

  test("números decimais", () => {
    expect(calculate("*", 1.5, 2)).toBe(3);
  });
});

describe("division", () => {
  test.each([["division"], ["/"]])("20 / 5 = 4 (%s)", (op) => {
    expect(calculate(op, 20, 5)).toBe(4);
  });

  test("resultado decimal", () => {
    expect(calculate("/", 1, 4)).toBe(0.25);
  });

  test("sinais negativos", () => {
    expect(calculate("/", -20, 5)).toBe(-4);
    expect(calculate("/", -20, -5)).toBe(4);
  });

  test("zero dividido por número é zero", () => {
    expect(calculate("/", 0, 5)).toBe(0);
  });

  test.each([["/"], ["division"]])("divisão por zero lança erro (%s)", (op) => {
    expect(() => calculate(op, 10, 0)).toThrow("Não é possível dividir por zero.");
  });

  test("divisão por -0 também lança erro", () => {
    expect(() => calculate("/", 10, -0)).toThrow("Não é possível dividir por zero.");
  });

  test("0 / 0 lança erro", () => {
    expect(() => calculate("/", 0, 0)).toThrow("Não é possível dividir por zero.");
  });
});

describe("modulus", () => {
  test.each([["modulus"], ["%"]])("10 %% 3 = 1 (%s)", (op) => {
    expect(calculate(op, 10, 3)).toBe(1);
  });

  test("operandos negativos e decimais", () => {
    expect(modulo(-10, 3)).toBe(-1);
    expect(modulo(5.5, 2)).toBe(1.5);
  });

  test("módulo por zero lança erro", () => {
    expect(() => modulo(5, 0)).toThrow("módulo por zero");
    expect(() => calculate("%", 5, 0)).toThrow("módulo por zero");
  });
});

describe("exponentiation", () => {
  test.each([["exponentiation"], ["**"], ["^"]])("2 ^ 8 = 256 (%s)", (op) => {
    expect(calculate(op, 2, 8)).toBe(256);
  });

  test("expoente zero, negativo e fracionário", () => {
    expect(power(5, 0)).toBe(1);
    expect(power(2, -1)).toBe(0.5);
    expect(power(9, 0.5)).toBe(3);
  });

  test("resultado fora do intervalo ou indefinido lança erro", () => {
    expect(() => calculate("^", 10, 400)).toThrow("fora do intervalo");
    expect(() => calculate("^", -1, 0.5)).toThrow("fora do intervalo");
    expect(() => calculate("^", 0, -1)).toThrow("fora do intervalo");
  });
});

describe("squareRoot", () => {
  test.each([["squareRoot"], ["sqrt"]])("raiz de 16 = 4 (%s)", (op) => {
    expect(calculate(op, 16)).toBe(4);
  });

  test("zero, decimais e não exatos", () => {
    expect(squareRoot(0)).toBe(0);
    expect(squareRoot(2.25)).toBe(1.5);
    expect(squareRoot(2)).toBeCloseTo(1.41421356);
  });

  test("número negativo lança erro", () => {
    expect(() => squareRoot(-4)).toThrow("raiz quadrada de número negativo");
    expect(() => calculate("sqrt", -4)).toThrow("raiz quadrada de número negativo");
  });

  test("operando não finito lança erro", () => {
    expect(() => calculate("sqrt", Infinity)).toThrow("finitos");
  });
});

describe("exemplos das operações estendidas", () => {
  test("modulo com 5 % 2", () => {
    expect(calculate("%", 5, 2)).toBe(1);
    expect(modulo(5, 2)).toBe(1);
  });

  test("power com 2 ^ 3", () => {
    expect(calculate("^", 2, 3)).toBe(8);
    expect(power(2, 3)).toBe(8);
  });

  test("square root com √16", () => {
    expect(calculate("sqrt", 16)).toBe(4);
    expect(squareRoot(16)).toBe(4);
  });
});

describe("casos extremos e validação", () => {
  test("operação inválida", () => {
    expect(() => calculate("&", 1, 2)).toThrow("Operação inválida");
    expect(() => calculate("", 1, 2)).toThrow("Operação inválida");
    expect(() => calculate(undefined, 1, 2)).toThrow("Operação inválida");
  });

  test("não aceita propriedades herdadas como operação", () => {
    expect(() => calculate("toString", 1, 2)).toThrow("Operação inválida");
    expect(() => calculate("__proto__", 1, 2)).toThrow("Operação inválida");
  });

  test.each([[NaN], [Infinity], [-Infinity]])("operando não finito (%p)", (value) => {
    expect(() => calculate("+", value, 1)).toThrow("Os operandos devem ser números finitos.");
    expect(() => calculate("+", 1, value)).toThrow("Os operandos devem ser números finitos.");
  });

  test("resultado fora do intervalo numérico", () => {
    expect(() => calculate("*", Number.MAX_VALUE, 2)).toThrow("fora do intervalo");
    expect(() => calculate("+", Number.MAX_VALUE, Number.MAX_VALUE)).toThrow("fora do intervalo");
  });

  test("números grandes dentro do intervalo", () => {
    expect(calculate("+", Number.MAX_SAFE_INTEGER, 0)).toBe(Number.MAX_SAFE_INTEGER);
  });
});
