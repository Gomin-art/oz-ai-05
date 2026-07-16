caculator.js
JavaScript
caculator.html
파일

[필수] 웹 브라우저 Console을 활용한 계산기 만들기

금일 학습한 내용을 바탕으로 웹 브라우저의 콘솔창에서 실행가능한 4칙연산 계산기를 만들어주세요.
4칙연산에 대한 계산이 가능할 것.
길이가 긴 계산식도 계산이 가능할 것.
사칙연산 우선순위( * , /  가 +, - 보다 먼저 계산됨)가 적용될 것.
여기에 올리고 싶은데 내가 git 연결이 여기랑 끊긴거 같거든 다시 연결하는 방법 알려줘
이렇게 팀원들이랑 작업하던게 있는데 그만하고 싶을때 코드
calulator_style.css
파일
caculator_v2.js
JavaScript
caculator_v2.html
파일
아래 과제를 수행한 후 Github Repository에 과제 파일을 업로드하고 Repository 링크를 제출해주세요.
calculator.html , calculator_style.css 파일을 경로에 넣고
calculator.js 파일을 생성하여 Javascript를 활용하여 계산기를 완성해주세요.

제공한 파일을 참고해서 만들어줘
2m 5s 동안 처리함

제공된 파일을 참고하여 과제용 계산기를 완성했습니다. 기존 파일명의 caculator, calulator 오타도 과제 요구사항에 맞게 calculator로 수정했습니다.

완성 파일:

calculator.html
calculator_style.css
calculator.js

세 파일을 모두 다음 폴더에 넣으세요.

C:\Users\hakyh\OZ_AH05\JavaScript_day1

구조는 다음과 같아야 합니다.

JavaScript_day1
├── calculator.html
├── calculator_style.css
└── calculator.js

구현된 기능:

덧셈, 뺄셈, 곱셈, 나눗셈
곱셈·나눗셈 우선 계산
긴 계산식 처리
소수점 계산
연산자 연속 입력 시 교체
0으로 나누기 오류 처리
ON/OFF와 초기화
키보드 숫자·연산자·Enter 입력
eval()을 사용하지 않은 직접 계산

파일을 넣은 후 OZ_AH05에서 실행하세요.

cd "C:\Users\hakyh\OZ_AH05"
git status
git add JavaScript_day1
git commit -m "Add JavaScript calculator assignment"
git push origin main

업로드 후 제출할 폴더 링크는 다음 형태입니다.

https://github.com/Gomin-art/oz-ai-05/tree/main/JavaScript_day1

GitHub에서 해당 링크를 열어 세 파일이 보이는지 확인한 다음 제출하면 됩니다.

C:\Users\hakyh\OZ_AH05\JavaScript_day2에 넣을거야

그럼 세 파일을 아래 경로에 넣으면 됩니다.

C:\Users\hakyh\OZ_AH05\JavaScript_day2

폴더 구조:

OZ_AH05
└── JavaScript_day2
    ├── calculator.html
    ├── calculator_style.css
    └── calculator.js

폴더가 없다면:

cd "C:\Users\hakyh\OZ_AH05"
mkdir JavaScript_day2

파일을 넣은 다음 GitHub에 업로드하세요.

git status
git add JavaScript_day2
git commit -m "Add JavaScript day2 calculator"
git push origin main

제출할 링크:

https://github.com/Gomin-art/oz-ai-05/tree/main/JavaScript_day2
세 파일을 day2 폴더에 넣을건데 day1이랑 파일 이름이 안 겹치게 파일 이름에 _2를 넣어줘
59s 동안 처리함

day1 파일과 겹치지 않도록 모두 _2를 붙였습니다.

calculator_2.html
calculator_style_2.css
calculator_2.js

다음 경로에 세 파일을 함께 넣으세요.

C:\Users\hakyh\OZ_AH05\JavaScript_day2

GitHub 업로드:

cd "C:\Users\hakyh\OZ_AH05"
git add JavaScript_day2
git commit -m "Add JavaScript day2 calculator"
git push origin main

제출 링크:

https://github.com/Gomin-art/oz-ai-05/tree/main/JavaScript_day2

calculator_2.js
const display = document.getElementById("display");

let currentFormula = "";
let isPowerOn = true;
let isCalculated = false;

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function togglePower() {
    isPowerOn = !isPowerOn;

    const buttons = document.querySelectorAll("button:not(.on-off)");
    const powerButton = document.querySelector(".on-off");

    buttons.forEach((button) => {
        button.disabled = !isPowerOn;
    });

    powerButton.classList.toggle("on", isPowerOn);
    display.style.backgroundColor = isPowerOn ? "#181b20" : "#0d0f12";
    display.value = isPowerOn ? "0" : "";
    currentFormula = "";
    isCalculated = false;
}

function getCurrentNumber() {
    return currentFormula.trim().split(/\s+/).at(-1) ?? "";
}

function appendNumber(value) {
    if (!isPowerOn) return;

    if (isCalculated || display.value === "Error" || display.value === "DivBy0") {
        currentFormula = "";
        isCalculated = false;
    }

    const currentNumber = getCurrentNumber();

    // 하나의 숫자에는 소수점을 한 번만 입력할 수 있다.
    if (value === "." && currentNumber.includes(".")) return;

    if (value === "." && (currentFormula === "" || currentFormula.endsWith(" "))) {
        currentFormula += "0.";
    } else if (currentFormula === "0" && value !== ".") {
        currentFormula = value;
    } else {
        currentFormula += value;
    }

    display.value = currentFormula;
}

function appendOperator(operator) {
    if (!isPowerOn) return;
    if (display.value === "Error" || display.value === "DivBy0") return;

    if (currentFormula === "") {
        currentFormula = "0";
    }

    // 마지막에 연산자가 있다면 새 연산자로 교체한다.
    if (/\s[+\-*/]\s$/.test(currentFormula)) {
        currentFormula = currentFormula.replace(/\s[+\-*/]\s$/, ` ${operator} `);
    } else {
        currentFormula += ` ${operator} `;
    }

    isCalculated = false;
    display.value = currentFormula;
}

function clearDisplay() {
    if (!isPowerOn) return;

    currentFormula = "";
    isCalculated = false;
    display.value = "0";
}

function calculate(formula) {
    const tokens = formula.trim().split(/\s+/);

    if (tokens.length === 0 || tokens.length % 2 === 0) {
        return "Error";
    }

    // 1단계: 곱셈과 나눗셈을 먼저 계산한다.
    const intermediateTokens = [];
    let index = 0;

    while (index < tokens.length) {
        const token = tokens[index];

        if (token === "*" || token === "/") {
            const left = Number(intermediateTokens.pop());
            const right = Number(tokens[index + 1]);

            if (!Number.isFinite(left) || !Number.isFinite(right)) return "Error";
            if (token === "/" && right === 0) return "DivBy0";

            const result = token === "*"
                ? multiply(left, right)
                : divide(left, right);

            intermediateTokens.push(result);
            index += 2;
        } else {
            intermediateTokens.push(token);
            index++;
        }
    }

    // 2단계: 덧셈과 뺄셈을 왼쪽부터 계산한다.
    let result = Number(intermediateTokens[0]);

    if (!Number.isFinite(result)) return "Error";

    for (let i = 1; i < intermediateTokens.length; i += 2) {
        const operator = intermediateTokens[i];
        const nextNumber = Number(intermediateTokens[i + 1]);

        if (!Number.isFinite(nextNumber)) return "Error";

        if (operator === "+") {
            result = add(result, nextNumber);
        } else if (operator === "-") {
            result = subtract(result, nextNumber);
        } else {
            return "Error";
        }
    }

    // 부동소수점 오차를 줄여 화면에 표시한다.
    return Number(result.toFixed(10));
}

function performCalculate() {
    if (!isPowerOn || currentFormula === "") return;

    // 연산자로 끝났다면 마지막 연산자를 제외하고 계산한다.
    const formula = currentFormula.replace(/\s[+\-*/]\s$/, "");
    const result = calculate(formula);

    display.value = result;
    isCalculated = true;
    currentFormula = result === "Error" || result === "DivBy0"
        ? ""
        : String(result);
}

document.addEventListener("keydown", (event) => {
    if (/^[0-9.]$/.test(event.key)) appendNumber(event.key);
    if (["+", "-", "*", "/"].includes(event.key)) appendOperator(event.key);
    if (event.key === "Enter" || event.key === "=") performCalculate();
    if (event.key === "Escape" || event.key === "Backspace") clearDisplay();
});

calculator_2.js
const display = document.getElementById("display");

let currentFormula = "";
let isPowerOn = true;
let isCalculated = false;

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function togglePower() {
    isPowerOn = !isPowerOn;

    const buttons = document.querySelectorAll("button:not(.on-off)");
    const powerButton = document.querySelector(".on-off");

    buttons.forEach((button) => {
        button.disabled = !isPowerOn;
    });

    powerButton.classList.toggle("on", isPowerOn);
    display.style.backgroundColor = isPowerOn ? "#181b20" : "#0d0f12";
    display.value = isPowerOn ? "0" : "";
    currentFormula = "";
    isCalculated = false;
}

function getCurrentNumber() {
    return currentFormula.trim().split(/\s+/).at(-1) ?? "";
}

function appendNumber(value) {
    if (!isPowerOn) return;

    if (isCalculated || display.value === "Error" || display.value === "DivBy0") {
        currentFormula = "";
        isCalculated = false;
    }

    const currentNumber = getCurrentNumber();

    // 하나의 숫자에는 소수점을 한 번만 입력할 수 있다.
    if (value === "." && currentNumber.includes(".")) return;

    if (value === "." && (currentFormula === "" || currentFormula.endsWith(" "))) {
        currentFormula += "0.";
    } else if (currentFormula === "0" && value !== ".") {
        currentFormula = value;
    } else {
        currentFormula += value;
    }

    display.value = currentFormula;
}

function appendOperator(operator) {
    if (!isPowerOn) return;
    if (display.value === "Error" || display.value === "DivBy0") return;

    if (currentFormula === "") {
        currentFormula = "0";
    }

    // 마지막에 연산자가 있다면 새 연산자로 교체한다.
    if (/\s[+\-*/]\s$/.test(currentFormula)) {
        currentFormula = currentFormula.replace(/\s[+\-*/]\s$/, ` ${operator} `);
    } else {
        currentFormula += ` ${operator} `;
    }

    isCalculated = false;
    display.value = currentFormula;
}

function clearDisplay() {
    if (!isPowerOn) return;

    currentFormula = "";
    isCalculated = false;
    display.value = "0";
}

function calculate(formula) {
    const tokens = formula.trim().split(/\s+/);

    if (tokens.length === 0 || tokens.length % 2 === 0) {
        return "Error";
    }

    // 1단계: 곱셈과 나눗셈을 먼저 계산한다.
    const intermediateTokens = [];
    let index = 0;

    while (index < tokens.length) {
        const token = tokens[index];

        if (token === "*" || token === "/") {
            const left = Number(intermediateTokens.pop());
            const right = Number(tokens[index + 1]);

            if (!Number.isFinite(left) || !Number.isFinite(right)) return "Error";
            if (token === "/" && right === 0) return "DivBy0";

            const result = token === "*"
                ? multiply(left, right)
                : divide(left, right);

            intermediateTokens.push(result);
            index += 2;
        } else {
            intermediateTokens.push(token);
            index++;
        }
    }

    // 2단계: 덧셈과 뺄셈을 왼쪽부터 계산한다.
    let result = Number(intermediateTokens[0]);

    if (!Number.isFinite(result)) return "Error";

    for (let i = 1; i < intermediateTokens.length; i += 2) {
        const operator = intermediateTokens[i];
        const nextNumber = Number(intermediateTokens[i + 1]);

        if (!Number.isFinite(nextNumber)) return "Error";

        if (operator === "+") {
            result = add(result, nextNumber);
        } else if (operator === "-") {
            result = subtract(result, nextNumber);
        } else {
            return "Error";
        }
    }

    // 부동소수점 오차를 줄여 화면에 표시한다.
    return Number(result.toFixed(10));
}

function performCalculate() {
    if (!isPowerOn || currentFormula === "") return;

    // 연산자로 끝났다면 마지막 연산자를 제외하고 계산한다.
    const formula = currentFormula.replace(/\s[+\-*/]\s$/, "");
    const result = calculate(formula);

    display.value = result;
    isCalculated = true;
    currentFormula = result === "Error" || result === "DivBy0"
        ? ""
        : String(result);
}

document.addEventListener("keydown", (event) => {
    if (/^[0-9.]$/.test(event.key)) appendNumber(event.key);
    if (["+", "-", "*", "/"].includes(event.key)) appendOperator(event.key);
    if (event.key === "Enter" || event.key === "=") performCalculate();
    if (event.key === "Escape" || event.key === "Backspace") clearDisplay();
});