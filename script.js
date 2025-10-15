class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') {
            this.currentOperand = '0';
        }
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    this.showError();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        this.currentOperand = this.roundResult(computation).toString();
        this.operation = undefined;
        this.previousOperand = '';
    }

    roundResult(number) {
        return Math.round((number + Number.EPSILON) * 100000000) / 100000000;
    }

    percentage() {
        const current = parseFloat(this.currentOperand);
        if (isNaN(current)) return;
        this.currentOperand = (current / 100).toString();
    }

    showError() {
        this.currentOperand = 'Error';
        setTimeout(() => {
            this.clear();
            this.updateDisplay();
        }, 1500);
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('ko-KR', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            const operationSymbol = {
                '+': '+',
                '-': '−',
                '*': '×',
                '/': '÷'
            };
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${operationSymbol[this.operation]}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
        
        // 디스플레이 애니메이션
        this.currentOperandElement.style.animation = 'none';
        setTimeout(() => {
            this.currentOperandElement.style.animation = 'slideIn 0.3s ease';
        }, 10);
    }
}

// 계산기 초기화
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// 버튼 클릭 애니메이션 효과
function addButtonAnimation(button) {
    button.classList.add('pressed');
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 300);
}

// 숫자 버튼 이벤트
document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => {
        addButtonAnimation(button);
        calculator.appendNumber(button.dataset.number);
        calculator.updateDisplay();
    });
});

// 연산자 버튼 이벤트
document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => {
        addButtonAnimation(button);
        calculator.chooseOperation(button.dataset.operator);
        calculator.updateDisplay();
    });
});

// 기능 버튼 이벤트
document.querySelectorAll('[data-action]').forEach(button => {
    button.addEventListener('click', () => {
        addButtonAnimation(button);
        
        switch(button.dataset.action) {
            case 'clear':
                calculator.clear();
                break;
            case 'delete':
                calculator.delete();
                break;
            case 'equals':
                calculator.compute();
                break;
            case 'percent':
                calculator.percentage();
                break;
        }
        
        calculator.updateDisplay();
    });
});

// 키보드 지원
document.addEventListener('keydown', (e) => {
    // 숫자 키
    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        calculator.appendNumber(e.key);
        calculator.updateDisplay();
        
        // 해당 버튼에 애니메이션 효과
        const button = document.querySelector(`[data-number="${e.key}"]`);
        if (button) addButtonAnimation(button);
    }
    
    // 연산자 키
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        calculator.chooseOperation(e.key);
        calculator.updateDisplay();
        
        const button = document.querySelector(`[data-operator="${e.key}"]`);
        if (button) addButtonAnimation(button);
    }
    
    // Enter 또는 = 키
    if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
        
        const button = document.querySelector('[data-action="equals"]');
        if (button) addButtonAnimation(button);
    }
    
    // Backspace 키
    if (e.key === 'Backspace') {
        calculator.delete();
        calculator.updateDisplay();
        
        const button = document.querySelector('[data-action="delete"]');
        if (button) addButtonAnimation(button);
    }
    
    // Escape 키
    if (e.key === 'Escape') {
        calculator.clear();
        calculator.updateDisplay();
        
        const button = document.querySelector('[data-action="clear"]');
        if (button) addButtonAnimation(button);
    }
    
    // % 키
    if (e.key === '%') {
        calculator.percentage();
        calculator.updateDisplay();
        
        const button = document.querySelector('[data-action="percent"]');
        if (button) addButtonAnimation(button);
    }
});

// 초기 디스플레이 업데이트
calculator.updateDisplay();
