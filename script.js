
const displayEl    = document.getElementById('display')
const expressionEl = document.getElementById('expression')

let firstOperand   = null  
let operator       = null   
let currentInput   = '0'   
let resetOnNext    = false  
let expressionStr  = ''    

function updateDisplay() {
  const len = currentInput.length
  displayEl.style.fontSize   = len > 12 ? '16px' : len > 9 ? '22px' : '34px'
  displayEl.textContent      = currentInput
  expressionEl.textContent   = expressionStr
}

function compute(a, op, b) {
  a = parseFloat(a)
  b = parseFloat(b)
  let result
  switch (op) {
    case '+': result = a + b; break
    case '-': result = a - b; break
    case 'x': result = a * b; break
    case '/':
      if (b === 0) return 'Error'
      result = a / b
      break
    default: return b
  }
  return parseFloat(result.toPrecision(10)).toString()
}


function inputDigit(digit) {
  if (resetOnNext) {
    currentInput = digit
    resetOnNext  = false
  } else {
    if (currentInput === '0') {
      currentInput = digit          
    } else {
      if (currentInput.length >= 13) return   
      currentInput += digit
    }
  }
  updateDisplay()
}

function inputDecimal() {
  if (resetOnNext) {
    currentInput = '0.'
    resetOnNext  = false
    updateDisplay()
    return
  }
  if (!currentInput.includes('.')) {
    currentInput += '.'
    updateDisplay()
  }
}

function inputOperator(op) {
  if (firstOperand !== null && !resetOnNext) {
    
    const result     = compute(firstOperand, operator, currentInput)
    currentInput     = result
    expressionStr    = `${result} ${op}`
    firstOperand     = result
  } else if (firstOperand !== null && resetOnNext) {
    expressionStr = `${firstOperand} ${op}`
  } else {
    firstOperand  = currentInput
    expressionStr = `${currentInput} ${op}`
  }

  operator    = op
  resetOnNext = true
  updateDisplay()
}

function inputEquals() {
  if (operator === null || firstOperand === null) return

  const a      = firstOperand
  const b      = currentInput
  const result = compute(a, operator, b)

  expressionStr = `${a} ${operator} ${b} =`
  currentInput  = result
  firstOperand  = null
  operator      = null
  resetOnNext   = true     

  updateDisplay()
}

function inputClear() {
  currentInput  = '0'
  firstOperand  = null
  operator      = null
  resetOnNext   = false
  expressionStr = ''
  updateDisplay()
}

const actions = {
  zero    : () => inputDigit('0'),
  one     : () => inputDigit('1'),
  two     : () => inputDigit('2'),
  three   : () => inputDigit('3'),
  four    : () => inputDigit('4'),
  five    : () => inputDigit('5'),
  six     : () => inputDigit('6'),
  seven   : () => inputDigit('7'),
  eight   : () => inputDigit('8'),
  nine    : () => inputDigit('9'),
  decimal : inputDecimal,
  add     : () => inputOperator('+'),
  subtract: () => inputOperator('-'),
  multiply: () => inputOperator('x'),
  divide  : () => inputOperator('/'),
  equals  : inputEquals,
  clear   : inputClear,
}

Object.entries(actions).forEach(([id, fn]) => {
  const el = document.getElementById(id)
  if (el) el.addEventListener('click', fn)
})

const keyMap = {
  '0':'zero','1':'one','2':'two','3':'three','4':'four',
  '5':'five','6':'six','7':'seven','8':'eight','9':'nine',
  '.':'decimal',
  '+':'add', '-':'subtract', '*':'multiply', 'x':'multiply', '/':'divide',
  'Enter':'equals', '=':'equals',
  'Escape':'clear', 'c':'clear', 'C':'clear',
}

document.addEventListener('keydown', e => {
  if (e.key === 'Backspace') {
    if (resetOnNext) return          
    if (currentInput.length > 1) {
      currentInput = currentInput.slice(0, -1)
    } else {
      currentInput = '0'
    }
    updateDisplay()
    return
  }

  const id = keyMap[e.key]
  if (!id || !actions[id]) return

  e.preventDefault()
  actions[id]()

  // Visual flash
  const el = document.getElementById(id)
  if (el) {
    el.style.filter = 'brightness(0.78)'
    setTimeout(() => (el.style.filter = ''), 110)
  }
})

updateDisplay()