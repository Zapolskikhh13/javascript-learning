
export const quizQuestions = [
  {
    id: 1,
    question: 'Для чего используется JavaScript?',
    answers: [
      'Для создания и обработки интерактивности на веб-страницах',
      'Только для оформления внешнего вида сайта',
      'Только для хранения файлов',
      'Для управления операционной системой'
    ],
    correctAnswer: 0,
    explanation: 'JavaScript используется для создания интерактивных элементов и реализации логики веб-приложений.'
  },
  {
    id: 2,
    question: 'Как правильно объявить переменную, значение которой нельзя переназначить?',
    answers: [
      'var',
      'let',
      'const',
      'static'
    ],
    correctAnswer: 2,
    explanation: 'Ключевое слово const используется для объявления переменной, которой нельзя присвоить новое значение.'
  },
  {
    id: 3,
    question: 'Какой оператор используется для строгого сравнения двух значений?',
    answers: [
      '=',
      '==',
      '===',
      '!='
    ],
    correctAnswer: 2,
    explanation: 'Оператор === сравнивает значения без автоматического преобразования типов.'
  },
  {
    id: 4,
    question: 'Как записать условную конструкцию в JavaScript?',
    answers: [
      'if (условие) { }',
      'when (условие) { }',
      'check (условие) { }',
      'condition (условие) { }'
    ],
    correctAnswer: 0,
    explanation: 'Для выполнения кода в зависимости от условия используется конструкция if.'
  },
  {
    id: 5,
    question: 'Какой цикл используется для повторения действий с известным количеством повторений?',
    answers: [
      'if',
      'for',
      'switch',
      'return'
    ],
    correctAnswer: 1,
    explanation: 'Цикл for часто применяется, когда известно количество повторений.'
  },
  {
    id: 6,
    question: 'Как правильно объявить функцию?',
    answers: [
      'function myFunction() { }',
      'create myFunction() { }',
      'def myFunction() { }',
      'new function = myFunction()'
    ],
    correctAnswer: 0,
    explanation: 'Функция может быть объявлена с помощью ключевого слова function.'
  },
  {
    id: 7,
    question: 'Какой метод добавляет элемент в конец массива?',
    answers: [
      'pop()',
      'shift()',
      'push()',
      'slice()'
    ],
    correctAnswer: 2,
    explanation: 'Метод push() добавляет один или несколько элементов в конец массива.'
  },
  {
    id: 8,
    question: 'Как получить количество элементов массива?',
    answers: [
      'array.size',
      'array.length',
      'array.count()',
      'array.items'
    ],
    correctAnswer: 1,
    explanation: 'Свойство length возвращает количество элементов массива.'
  },
  {
    id: 9,
    question: 'Что выведет команда console.log(typeof "Hello")?',
    answers: [
      'number',
      'boolean',
      'object',
      'string'
    ],
    correctAnswer: 3,
    explanation: 'Оператор typeof возвращает тип значения. Для строк результатом будет string.'
  },
  {
    id: 10,
    question: 'Как вывести сообщение в консоль браузера?',
    answers: [
      'print("Hello")',
      'console.log("Hello")',
      'echo("Hello")',
      'write("Hello")'
    ],
    correctAnswer: 1,
    explanation: 'Метод console.log() используется для вывода информации в консоль.'
  }
]
