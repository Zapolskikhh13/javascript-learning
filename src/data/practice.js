
export const practiceTasks = [
  {
    id: '01',
    title: 'Работа со строками',
    topic: 'Переменные и типы данных',
    level: 'Начальный',
    description: 'Создай переменную language со значением "JavaScript" и выведи сообщение: "Я изучаю JavaScript".',
    starterCode: `const language = "JavaScript";

// Выведи сообщение с помощью console.log()`,
    expectedOutput: 'Я изучаю JavaScript',
    hint: 'Используй конкатенацию строк или шаблонную строку.'
  },
  {
    id: '02',
    title: 'Расчёт стоимости покупки',
    topic: 'Переменные и типы данных',
    level: 'Начальный',
    description: 'Создай две переменные: price со значением 150 и quantity со значением 3. Вычисли общую стоимость покупки и выведи результат.',
    starterCode: `const price = 150;
const quantity = 3;

// Вычисли общую стоимость
// Выведи результат`,
    expectedOutput: '450',
    hint: 'Для вычисления стоимости умножь цену на количество.'
  },
  {
    id: '03',
    title: 'Проверка числа',
    topic: 'Условия и ветвления',
    level: 'Начальный',
    description: 'Создай переменную number со значением -7. Если число больше нуля, выведи "Положительное". В противном случае выведи "Неположительное".',
    starterCode: `const number = -7;

// Добавь условие if и else`,
    expectedOutput: 'Неположительное',
    hint: 'Используй условие number > 0.'
  },
  {
    id: '04',
    title: 'Сумма чётных чисел',
    topic: 'Циклы',
    level: 'Средний',
    description: 'Используя цикл, найди сумму всех чётных чисел от 1 до 10 включительно и выведи результат.',
    starterCode: `let sum = 0;

// Используй цикл for
// Проверяй чётность числа
// В конце выведи sum`,
    expectedOutput: '30',
    hint: 'Число является чётным, если остаток от деления на 2 равен нулю.'
  },
  {
    id: '05',
    title: 'Перевод температуры',
    topic: 'Функции',
    level: 'Средний',
    description: 'Создай функцию celsiusToFahrenheit, которая переводит температуру из градусов Цельсия в Фаренгейты по формуле F = C * 9 / 5 + 32. Вызови её для значения 25 и выведи результат.',
    starterCode: `function celsiusToFahrenheit(celsius) {
  // Напиши формулу перевода
}

console.log(celsiusToFahrenheit(25));`,
    expectedOutput: '77',
    hint: 'Используй формулу: celsius * 9 / 5 + 32.'
  },
  {
    id: '06',
    title: 'Поиск наибольшего числа',
    topic: 'Массивы',
    level: 'Средний',
    description: 'Дан массив numbers. Найди наибольшее число в массиве и выведи его.',
    starterCode: `const numbers = [4, 9, 2, 15, 6];

// Найди наибольшее число
// Выведи результат`,
    expectedOutput: '15',
    hint: 'Можно использовать метод Math.max() с оператором spread (...).'
  }
]
