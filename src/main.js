
import './style.css'

import { topics } from './data/topics.js'
import { lessons } from './data/lessons.js'
import { practiceTasks } from './data/practice.js'
import { quizQuestions } from './data/quiz.js'

import {
  getCompletedTopics,
  getProgressPercentage,
  completeTopic,
  getCompletedPracticeTasks,
  completePracticeTask
} from './modules/progress.js'

const app = document.querySelector('#app')

let currentLesson = null
let currentPractice = null
let answerIsCorrect = false
let runner = createRunner()

// Состояние итогового тестирования
let currentQuestionIndex = 0
let quizScore = 0
let selectedAnswer = null
let quizFinished = false

const QUIZ_RESULT_KEY = 'javascriptLabQuizBestScore'

app.innerHTML = `
  <div class="app">
    <aside class="sidebar">
      <div class="logo">
        <div class="logo-icon">JS</div>
        <span>JavaScript<span class="logo-light">Lab</span></span>
      </div>

      <div class="menu-caption">ОБУЧЕНИЕ</div>

      <nav class="navigation">
        <button class="nav-link active" data-page="home">⌂ <span>Главная</span></button>
        <button class="nav-link" data-page="lessons">▤ <span>Уроки</span></button>
        <button class="nav-link" data-page="practice">⌨ <span>Практика</span></button>
        <button class="nav-link" data-page="quiz">✓ <span>Тестирование</span></button>
        <button class="nav-link" data-page="progress">◷ <span>Мой прогресс</span></button>
      </nav>

      <div class="sidebar-bottom">
        <div class="sidebar-note">Учись программировать<br>шаг за шагом.</div>
        <div class="profile">
          <div class="avatar">JS</div>
          <div>
            <strong>Мой профиль</strong>
            <small>Начинающий разработчик</small>
          </div>
        </div>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <span>Обучающая платформа</span>
        <span class="topbar-label">JavaScript Course</span>
      </header>

      <div id="home-page">
        <section class="welcome">
          <div>
            <div class="eyebrow">ТВОЙ ПУТЬ В ПРОГРАММИРОВАНИИ</div>
            <h1>Изучай JavaScript<br><span>с нуля до уверенного уровня</span></h1>
            <p>Изучай теорию, выполняй практические задания<br>и отслеживай свои результаты.</p>
            <button class="primary-button" id="start-learning">Начать обучение →</button>
          </div>

          <div class="hero-art">
            <div class="hero-code">JS</div>
            <div class="hero-bracket">{ }</div>
            <div class="hero-caption">LEARN BY DOING</div>
          </div>
        </section>

        <section class="stats">
          <div class="stat-card">
            <span>Учебные темы</span>
            <strong>${topics.length}</strong>
            <small>В программе обучения</small>
          </div>

          <div class="stat-card">
            <span>Завершено тем</span>
            <strong id="completed-count">0</strong>
            <small>Твой текущий результат</small>
          </div>

          <div class="stat-card">
            <span>Прогресс обучения</span>
            <strong id="progress-percent">0%</strong>
            <div class="progress-track">
              <div id="progress-fill" style="width:0%"></div>
            </div>
          </div>
        </section>

        <section class="course-section" id="course">
          <div class="section-heading">
            <div>
              <div class="eyebrow">УЧЕБНАЯ ПРОГРАММА</div>
              <h2>Основы JavaScript</h2>
            </div>
            <span class="course-count">${topics.length} учебных тем</span>
          </div>

          <div class="topic-grid">
            ${topics.map(topic => `
              <article class="topic-card">
                <div class="topic-top">
                  <span class="topic-number">${topic.number}</span>
                  <span class="topic-status" data-status="${topic.number}"></span>
                </div>
                <h3>${topic.title}</h3>
                <p>${topic.description}</p>
                <div class="topic-meta">
                  <span>${topic.level}</span>
                  <span>${topic.duration}</span>
                </div>
                <button class="topic-button" data-topic="${topic.number}">
                  Перейти к теме →
                </button>
              </article>
            `).join('')}
          </div>
        </section>
      </div>

      <section id="lesson-view" style="display:none; max-width:950px; padding:30px 0;">
        <button class="primary-button" id="back-to-course" style="margin-bottom:25px;">
          ← Вернуться к программе
        </button>
        <div class="eyebrow" id="lesson-number"></div>
        <h1 id="lesson-title" style="margin:12px 0 20px;"></h1>
        <h2>1. Теоретический материал</h2>
        <p id="lesson-theory" style="line-height:1.8; white-space:pre-line;"></p>
        <h2 style="margin-top:30px;">2. Пример кода</h2>
        <pre id="lesson-example" style="background:#111827; color:#f9fafb; padding:20px; border-radius:10px; overflow-x:auto; white-space:pre-wrap;"></pre>
        <p id="lesson-explanation" style="line-height:1.8;"></p>
        <h2 style="margin-top:30px;">3. Практическое задание</h2>
        <p id="lesson-task" style="line-height:1.8;"></p>
        <textarea id="lesson-answer" rows="9" spellcheck="false" style="display:block; box-sizing:border-box; width:100%; max-width:750px; padding:15px; margin:15px 0; border:1px solid #cbd5e1; border-radius:8px; font-family:monospace; font-size:15px; background:#111827; color:#f9fafb;"></textarea>
        <button class="primary-button" id="run-code">▶ Запустить код</button>
        <h3 style="margin-top:25px;">Результат выполнения</h3>
        <pre id="code-output" style="background:#111827; color:#f9fafb; padding:18px; border-radius:10px; min-height:45px; max-width:750px; white-space:pre-wrap; overflow-wrap:anywhere;">Здесь появится результат выполнения программы.</pre>
        <p id="answer-feedback" role="status" style="margin-top:15px; font-weight:600;"></p>
        <button class="primary-button" id="complete-lesson" style="display:none; margin-top:15px;">
          Завершить урок ✓
        </button>
      </section>

      <section id="progress-page" style="display:none; max-width:950px; padding:30px 0;">
        <div class="eyebrow">ТВОИ РЕЗУЛЬТАТЫ</div>
        <h1 style="margin:12px 0;">Мой прогресс</h1>
        <p style="line-height:1.8; color:#64748b;">Здесь отображается ход освоения учебной программы JavaScript.</p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:16px; margin:25px 0;">
          <div class="stat-card">
            <span>Всего учебных тем</span>
            <strong id="progress-total">${topics.length}</strong>
            <small>В программе курса</small>
          </div>
          <div class="stat-card">
            <span>Завершено</span>
            <strong id="progress-completed">0</strong>
            <small>Успешно пройденные темы</small>
          </div>
          <div class="stat-card">
            <span>Общий результат</span>
            <strong id="progress-page-percent">0%</strong>
            <small>Доля завершённой программы</small>
          </div>
        </div>

        <div style="background:#e2e8f0; height:12px; border-radius:20px; overflow:hidden; margin-bottom:30px;">
          <div id="progress-page-fill" style="height:100%; width:0%; background:#eab308; transition:width .3s;"></div>
        </div>

        <h2 style="margin-bottom:18px;">Статус учебных тем</h2>
        <div id="progress-topic-list" style="display:grid; gap:12px;"></div>

        <h2 style="margin:35px 0 18px;">Практические задания</h2>

        <div class="stats" style="margin:20px 0;">
          <div class="stat-card">
            <span>Всего заданий</span>
            <strong id="progress-practice-total">${practiceTasks.length}</strong>
            <small>В практическом разделе</small>
          </div>
          <div class="stat-card">
            <span>Выполнено</span>
            <strong id="progress-practice-completed">0</strong>
            <small>Правильные ответы</small>
          </div>
          <div class="stat-card">
            <span>Осталось</span>
            <strong id="progress-practice-remaining">${practiceTasks.length}</strong>
            <small>Задания для выполнения</small>
          </div>
        </div>

        <div id="progress-practice-list" style="display:grid; gap:12px;"></div>

        <h2 style="margin:35px 0 18px;">Итоговое тестирование</h2>
        <div class="stats" style="margin:20px 0;">
          <div class="stat-card">
            <span>Количество вопросов</span>
            <strong id="progress-quiz-total">${quizQuestions.length}</strong>
            <small>В итоговом тесте</small>
          </div>
          <div class="stat-card">
            <span>Лучший результат</span>
            <strong id="progress-quiz-best">Не пройден</strong>
            <small>Сохранённый результат</small>
          </div>
        </div>
      </section>

      <section id="practice-page" style="display:none; max-width:950px; padding:30px 0;">
        <div class="eyebrow">ЗАКРЕПЛЕНИЕ ЗНАНИЙ</div>
        <h1 style="margin:12px 0;">Практические задания</h1>
        <p style="line-height:1.8; color:#64748b;">
          Выполняй дополнительные упражнения, запускай программы и проверяй результат.
        </p>

        <div class="stats" style="margin:25px 0;">
          <div class="stat-card">
            <span>Всего заданий</span>
            <strong id="practice-total">${practiceTasks.length}</strong>
            <small>В практическом разделе</small>
          </div>
          <div class="stat-card">
            <span>Выполнено</span>
            <strong id="practice-completed">0</strong>
            <small>Правильные ответы</small>
          </div>
          <div class="stat-card">
            <span>Осталось</span>
            <strong id="practice-remaining">${practiceTasks.length}</strong>
            <small>Задания для выполнения</small>
          </div>
        </div>

        <div id="practice-list" style="display:grid; gap:14px;"></div>

        <div id="practice-work" style="display:none; margin-top:30px; padding:24px; border:1px solid #e2e8f0; border-radius:12px; background:#fff;">
          <button class="topic-button" id="back-to-practice">← Ко всем заданиям</button>
          <div class="eyebrow" id="practice-topic" style="margin-top:25px;"></div>
          <h2 id="practice-title" style="margin:10px 0;"></h2>
          <p id="practice-level" style="color:#64748b;"></p>
          <p id="practice-description" style="line-height:1.8; margin:20px 0;"></p>

          <button id="show-hint" class="topic-button">Показать подсказку</button>
          <p id="practice-hint" style="display:none; padding:12px; background:#fef9c3; border-radius:8px; line-height:1.6;"></p>

          <h3 style="margin-top:25px;">Редактор кода</h3>
          <textarea id="practice-answer" rows="10" spellcheck="false" style="display:block; box-sizing:border-box; width:100%; padding:15px; margin:15px 0; border:1px solid #cbd5e1; border-radius:8px; font-family:monospace; font-size:15px; background:#111827; color:#f9fafb;"></textarea>

          <button class="primary-button" id="run-practice">▶ Проверить решение</button>

          <h3 style="margin-top:25px;">Результат выполнения</h3>
          <pre id="practice-output" style="background:#111827; color:#f9fafb; padding:18px; border-radius:10px; min-height:45px; white-space:pre-wrap; overflow-wrap:anywhere;">Здесь появится результат.</pre>
          <p id="practice-feedback" role="status" style="font-weight:600; margin-top:15px;"></p>
        </div>
      </section>

      <section id="quiz-page" style="display:none; max-width:850px; padding:30px 0;">
        <div class="eyebrow">ПРОВЕРКА ЗНАНИЙ</div>
        <h1 style="margin:12px 0;">Итоговое тестирование</h1>
        <p style="line-height:1.8; color:#64748b;">
          Ответь на вопросы по основным темам курса JavaScript и проверь, насколько хорошо усвоен материал.
        </p>

        <div class="stats" style="margin:25px 0;">
          <div class="stat-card">
            <span>Количество вопросов</span>
            <strong>${quizQuestions.length}</strong>
            <small>В итоговом тесте</small>
          </div>
          <div class="stat-card">
            <span>Лучший результат</span>
            <strong id="quiz-best-score">Не пройден</strong>
            <small>Сохраняется автоматически</small>
          </div>
        </div>

        <div id="quiz-intro" style="padding:25px; background:#fff; border:1px solid #e2e8f0; border-radius:12px;">
          <h2>Перед началом</h2>
          <p style="line-height:1.8; color:#64748b;">
            Тест содержит ${quizQuestions.length} вопросов с четырьмя вариантами ответа.
            За каждый правильный ответ начисляется один балл.
            После выбора ответа появится пояснение.
          </p>
          <p style="line-height:1.8; color:#64748b;">
            Для успешного прохождения необходимо набрать не менее 70% правильных ответов.
          </p>
          <button class="primary-button" id="start-quiz">Начать тестирование →</button>
        </div>

        <div id="quiz-question-container" style="display:none; margin-top:25px; padding:25px; background:#fff; border:1px solid #e2e8f0; border-radius:12px;">
          <div style="display:flex; justify-content:space-between; gap:15px; flex-wrap:wrap; margin-bottom:15px;">
            <span id="quiz-question-number" style="color:#64748b; font-weight:600;"></span>
            <span id="quiz-current-score" style="color:#64748b;">Правильных ответов: 0</span>
          </div>

          <div style="height:9px; background:#e2e8f0; border-radius:20px; overflow:hidden; margin-bottom:25px;">
            <div id="quiz-progress-fill" style="height:100%; width:0%; background:#eab308; transition:width .3s;"></div>
          </div>

          <h2 id="quiz-question-text" style="line-height:1.5; margin-bottom:22px;"></h2>

          <div id="quiz-answers" style="display:grid; gap:12px;"></div>

          <div id="quiz-explanation" role="status" style="display:none; margin-top:20px; padding:15px; border-radius:8px; line-height:1.7;"></div>

          <button class="primary-button" id="next-question" style="display:none; margin-top:20px;">
            Следующий вопрос →
          </button>
        </div>

        <div id="quiz-result" style="display:none; margin-top:25px; padding:25px; background:#fff; border:1px solid #e2e8f0; border-radius:12px;">
          <div class="eyebrow">РЕЗУЛЬТАТ ТЕСТИРОВАНИЯ</div>
          <h2 id="quiz-result-title" style="margin:15px 0;"></h2>
          <div id="quiz-result-percent" style="font-size:42px; font-weight:700; margin:20px 0;"></div>
          <p id="quiz-result-description" style="line-height:1.8; color:#64748b;"></p>
          <p id="quiz-result-best" style="margin:15px 0; font-weight:600;"></p>
          <button class="primary-button" id="restart-quiz">Пройти тест повторно</button>
        </div>
      </section>

      <footer>JavaScriptLab · Обучающая платформа</footer>
    </main>
  </div>
`

// Создание изолированной среды для запуска пользовательского кода
function createRunner() {
  const frame = document.createElement('iframe')
  frame.setAttribute('sandbox', 'allow-scripts')
  frame.title = 'Среда выполнения JavaScript'
  frame.style.display = 'none'

  frame.srcdoc = `
    <!DOCTYPE html>
    <html>
      <body>
        <script>
          window.addEventListener('message', (event) => {
            if (!event.data || event.data.type !== 'run-code') return

            const results = []

            function formatValue(value) {
              if (typeof value === 'string') return value
              try {
                return JSON.stringify(value)
              } catch {
                return String(value)
              }
            }

            const safeConsole = {
              log: (...values) => results.push(values.map(formatValue).join(' ')),
              warn: (...values) => results.push('Предупреждение: ' + values.map(formatValue).join(' ')),
              error: (...values) => results.push('Ошибка: ' + values.map(formatValue).join(' '))
            }

            try {
              const execute = new Function('console', '"use strict";\\n' + event.data.code)
              execute(safeConsole)

              parent.postMessage({
                type: 'code-result',
                output: results.join('\\n') || 'Код выполнен. Вывода нет.',
                success: true,
                context: event.data.context
              }, '*')
            } catch (error) {
              parent.postMessage({
                type: 'code-result',
                output: error.name + ': ' + error.message,
                success: false,
                context: event.data.context
              }, '*')
            }
          })
        <\/script>
      </body>
    </html>
  `

  document.body.appendChild(frame)
  return frame
}

// Работа с сохранённым результатом теста
function getBestQuizScore() {
  try {
    const score = localStorage.getItem(QUIZ_RESULT_KEY)
    return score === null ? null : Number(score)
  } catch {
    return null
  }
}

function saveBestQuizScore(score) {
  const previousBest = getBestQuizScore()

  if (previousBest === null || score > previousBest) {
    localStorage.setItem(QUIZ_RESULT_KEY, String(score))
  }
}

function updateQuizStats() {
  const bestScore = getBestQuizScore()
  const text = bestScore === null ? 'Не пройден' : `${bestScore}%`

  document.querySelector('#quiz-best-score').textContent = text
  document.querySelector('#progress-quiz-best').textContent = text
}

// Обновление прогресса обучения
function updateProgress() {
  const completed = getCompletedTopics()
  const percentage = getProgressPercentage(topics.length)

  document.querySelector('#completed-count').textContent = completed.length
  document.querySelector('#progress-percent').textContent = percentage + '%'
  document.querySelector('#progress-fill').style.width = percentage + '%'

  topics.forEach(topic => {
    const isCompleted = completed.includes(topic.number)

    document.querySelector(`[data-status="${topic.number}"]`).textContent =
      isCompleted ? 'Завершено' : 'Не начато'

    document.querySelector(`[data-topic="${topic.number}"]`).textContent =
      isCompleted ? 'Повторить тему →' : 'Перейти к теме →'
  })

  renderProgressPage()
}

// Отображение страницы прогресса
function renderProgressPage() {
  const completed = getCompletedTopics()
  const completedPractice = getCompletedPracticeTasks()
  const percentage = getProgressPercentage(topics.length)

  document.querySelector('#progress-total').textContent = topics.length
  document.querySelector('#progress-completed').textContent = completed.length
  document.querySelector('#progress-page-percent').textContent = percentage + '%'
  document.querySelector('#progress-page-fill').style.width = percentage + '%'

  document.querySelector('#progress-topic-list').innerHTML = topics.map(topic => {
    const isCompleted = completed.includes(topic.number)

    return `
      <article style="display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap; padding:18px; border:1px solid #e2e8f0; border-radius:12px; background:#fff;">
        <div>
          <div style="font-size:13px; color:#64748b; margin-bottom:5px;">ТЕМА ${topic.number}</div>
          <strong style="font-size:16px;">${topic.title}</strong>
          <div style="font-size:13px; color:#64748b; margin-top:6px;">${topic.level} · ${topic.duration}</div>
        </div>
        <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
          <span style="font-size:13px; font-weight:600; color:${isCompleted ? '#15803d' : '#64748b'};">
            ${isCompleted ? '✓ Завершено' : 'Не начато'}
          </span>
          <button class="topic-button" data-progress-topic="${topic.number}">
            ${isCompleted ? 'Повторить' : 'Начать урок'}
          </button>
        </div>
      </article>
    `
  }).join('')

  document.querySelector('#progress-practice-total').textContent = practiceTasks.length
  document.querySelector('#progress-practice-completed').textContent = completedPractice.length
  document.querySelector('#progress-practice-remaining').textContent =
    practiceTasks.length - completedPractice.length

  document.querySelector('#progress-practice-list').innerHTML = practiceTasks.map(task => {
    const isCompleted = completedPractice.includes(task.id)

    return `
      <article style="display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap; padding:18px; border:1px solid #e2e8f0; border-radius:12px; background:#fff;">
        <div>
          <div style="font-size:13px; color:#64748b; margin-bottom:5px;">
            ЗАДАНИЕ ${task.id} · ${task.topic}
          </div>
          <strong style="font-size:16px;">${task.title}</strong>
        </div>
        <span style="font-size:13px; font-weight:600; color:${isCompleted ? '#15803d' : '#64748b'};">
          ${isCompleted ? '✓ Выполнено' : 'Не выполнено'}
        </span>
      </article>
    `
  }).join('')

  updateQuizStats()
}

// Статистика практических заданий
function updatePracticeStats() {
  const completed = getCompletedPracticeTasks()

  document.querySelector('#practice-completed').textContent = completed.length
  document.querySelector('#practice-remaining').textContent =
    practiceTasks.length - completed.length
}

// Список практических заданий
function renderPracticeList() {
  const completed = getCompletedPracticeTasks()

  document.querySelector('#practice-list').innerHTML = practiceTasks.map(task => {
    const isCompleted = completed.includes(task.id)

    return `
      <article style="padding:20px; border:1px solid #e2e8f0; border-radius:12px; background:#fff;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <span style="font-size:13px; color:#64748b;">ЗАДАНИЕ ${task.id} · ${task.topic}</span>
          <span style="font-size:13px; font-weight:600; color:${isCompleted ? '#15803d' : '#64748b'};">
            ${isCompleted ? '✓ Выполнено' : task.level}
          </span>
        </div>
        <h3 style="margin:12px 0;">${task.title}</h3>
        <p style="color:#64748b; line-height:1.6;">${task.description}</p>
        <button class="topic-button" data-practice="${task.id}" style="margin-top:12px;">
          ${isCompleted ? 'Повторить задание →' : 'Открыть задание →'}
        </button>
      </article>
    `
  }).join('')
}

// Открытие практического задания
function openPractice(id) {
  const task = practiceTasks.find(item => item.id === id)
  if (!task) return

  currentPractice = id

  document.querySelector('#practice-list').style.display = 'none'
  document.querySelector('#practice-work').style.display = 'block'

  document.querySelector('#practice-topic').textContent = task.topic
  document.querySelector('#practice-title').textContent = task.title
  document.querySelector('#practice-level').textContent = 'Уровень сложности: ' + task.level
  document.querySelector('#practice-description').textContent = task.description
  document.querySelector('#practice-answer').value = task.starterCode

  document.querySelector('#practice-hint').textContent = task.hint
  document.querySelector('#practice-hint').style.display = 'none'

  document.querySelector('#practice-output').textContent = 'Здесь появится результат.'
  document.querySelector('#practice-feedback').textContent = ''
  document.querySelector('#show-hint').textContent = 'Показать подсказку'
}

// Закрытие практического задания
function closePractice() {
  currentPractice = null
  document.querySelector('#practice-work').style.display = 'none'
  document.querySelector('#practice-list').style.display = 'grid'
  renderPracticeList()
}

// Открытие урока
function openLesson(number) {
  const lesson = lessons[number]

  if (!lesson) {
    alert('Материалы этого урока пока не добавлены.')
    return
  }

  currentLesson = number
  answerIsCorrect = false

  hidePages()
  document.querySelector('#lesson-view').style.display = 'block'

  document.querySelector('#lesson-number').textContent =
    `УРОК ${number} · ОСНОВЫ JAVASCRIPT`
  document.querySelector('#lesson-title').textContent = lesson.title
  document.querySelector('#lesson-theory').textContent = lesson.theory
  document.querySelector('#lesson-example').textContent = lesson.example
  document.querySelector('#lesson-explanation').textContent = lesson.explanation
  document.querySelector('#lesson-task').textContent = lesson.task
  document.querySelector('#lesson-answer').value = lesson.starterCode
  document.querySelector('#code-output').textContent = 'Здесь появится результат выполнения программы.'
  document.querySelector('#answer-feedback').textContent = ''
  document.querySelector('#complete-lesson').style.display = 'none'

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Скрытие всех страниц
function hidePages() {
  document.querySelector('#home-page').style.display = 'none'
  document.querySelector('#lesson-view').style.display = 'none'
  document.querySelector('#progress-page').style.display = 'none'
  document.querySelector('#practice-page').style.display = 'none'
  document.querySelector('#quiz-page').style.display = 'none'
}

// Переключение страниц
function showPage(page) {
  hidePages()
  currentLesson = null
  currentPractice = null

  if (page === 'progress') {
    document.querySelector('#progress-page').style.display = 'block'
    renderProgressPage()
  } else if (page === 'practice') {
    document.querySelector('#practice-page').style.display = 'block'
    document.querySelector('#practice-list').style.display = 'grid'
    document.querySelector('#practice-work').style.display = 'none'
    renderPracticeList()
    updatePracticeStats()
  } else if (page === 'quiz') {
    document.querySelector('#quiz-page').style.display = 'block'
    updateQuizStats()
  } else {
    document.querySelector('#home-page').style.display = 'block'

    if (page === 'lessons') {
      setTimeout(() => {
        document.querySelector('#course').scrollIntoView({ behavior: 'smooth' })
      }, 0)
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Начало тестирования
function startQuiz() {
  currentQuestionIndex = 0
  quizScore = 0
  selectedAnswer = null
  quizFinished = false

  document.querySelector('#quiz-intro').style.display = 'none'
  document.querySelector('#quiz-result').style.display = 'none'
  document.querySelector('#quiz-question-container').style.display = 'block'

  renderQuizQuestion()
}

// Отображение текущего вопроса
function renderQuizQuestion() {
  const question = quizQuestions[currentQuestionIndex]
  if (!question) return

  selectedAnswer = null

  document.querySelector('#quiz-question-number').textContent =
    `Вопрос ${currentQuestionIndex + 1} из ${quizQuestions.length}`

  document.querySelector('#quiz-current-score').textContent =
    `Правильных ответов: ${quizScore}`

  const progress = (currentQuestionIndex / quizQuestions.length) * 100
  document.querySelector('#quiz-progress-fill').style.width = progress + '%'

  document.querySelector('#quiz-question-text').textContent = question.question

  document.querySelector('#quiz-answers').innerHTML = question.answers.map((answer, index) => `
    <button
      class="topic-button"
      data-quiz-answer="${index}"
      style="display:block; width:100%; text-align:left; padding:15px; white-space:normal;"
    >
      ${String.fromCharCode(65 + index)}. ${answer}
    </button>
  `).join('')

  document.querySelector('#quiz-explanation').style.display = 'none'
  document.querySelector('#quiz-explanation').textContent = ''
  document.querySelector('#next-question').style.display = 'none'
  document.querySelector('#next-question').textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? 'Завершить тест →'
      : 'Следующий вопрос →'
}

// Проверка выбранного ответа
function selectQuizAnswer(answerIndex) {
  if (selectedAnswer !== null || quizFinished) return

  const question = quizQuestions[currentQuestionIndex]
  if (!question) return

  selectedAnswer = answerIndex

  const isCorrect = answerIndex === question.correctAnswer

  if (isCorrect) {
    quizScore++
  }

  const answerButtons = document.querySelectorAll('[data-quiz-answer]')

  answerButtons.forEach((button, index) => {
    button.disabled = true
    button.style.cursor = 'default'

    if (index === question.correctAnswer) {
      button.style.border = '2px solid #16a34a'
      button.style.background = '#dcfce7'
      button.style.color = '#166534'
    } else if (index === answerIndex && !isCorrect) {
      button.style.border = '2px solid #dc2626'
      button.style.background = '#fee2e2'
      button.style.color = '#991b1b'
    }
  })

  const explanation = document.querySelector('#quiz-explanation')
  explanation.style.display = 'block'
  explanation.style.background = isCorrect ? '#dcfce7' : '#fee2e2'
  explanation.style.color = isCorrect ? '#166534' : '#991b1b'
  explanation.textContent =
    (isCorrect ? 'Правильно! ' : 'Неверно. ') + question.explanation

  document.querySelector('#quiz-current-score').textContent =
    `Правильных ответов: ${quizScore}`

  document.querySelector('#next-question').style.display = 'inline-block'
}

// Переход к следующему вопросу
function nextQuizQuestion() {
  if (selectedAnswer === null) return

  if (currentQuestionIndex < quizQuestions.length - 1) {
    currentQuestionIndex++
    renderQuizQuestion()
  } else {
    finishQuiz()
  }
}

// Завершение тестирования
function finishQuiz() {
  quizFinished = true

  const percentage = Math.round((quizScore / quizQuestions.length) * 100)
  const passed = percentage >= 70

  saveBestQuizScore(percentage)

  document.querySelector('#quiz-question-container').style.display = 'none'
  document.querySelector('#quiz-result').style.display = 'block'

  document.querySelector('#quiz-result-title').textContent =
    passed ? 'Тест успешно пройден!' : 'Тест завершён'

  document.querySelector('#quiz-result-percent').textContent =
    `${percentage}%`

  document.querySelector('#quiz-result-percent').style.color =
    passed ? '#15803d' : '#dc2626'

  document.querySelector('#quiz-result-description').textContent =
    `Правильных ответов: ${quizScore} из ${quizQuestions.length}. ` +
    (passed
      ? 'Ты успешно освоил основные понятия курса JavaScript.'
      : 'Рекомендуем повторить учебные материалы и пройти тест ещё раз.')

  const bestScore = getBestQuizScore()

  document.querySelector('#quiz-result-best').textContent =
    `Твой лучший результат: ${bestScore}%`

  updateQuizStats()
}

// Возврат к начальному экрану теста
function resetQuizScreen() {
  document.querySelector('#quiz-result').style.display = 'none'
  document.querySelector('#quiz-question-container').style.display = 'none'
  document.querySelector('#quiz-intro').style.display = 'block'
  updateQuizStats()
}

// Обработчики главной страницы и уроков
document.querySelector('#start-learning').addEventListener('click', () => {
  openLesson('01')
})

document.querySelectorAll('[data-topic]').forEach(button => {
  button.addEventListener('click', () => openLesson(button.dataset.topic))
})

document.querySelector('#progress-topic-list').addEventListener('click', event => {
  const button = event.target.closest('[data-progress-topic]')
  if (button) openLesson(button.dataset.progressTopic)
})

// Обработчики практики
document.querySelector('#practice-list').addEventListener('click', event => {
  const button = event.target.closest('[data-practice]')
  if (button) openPractice(button.dataset.practice)
})

document.querySelector('#back-to-practice').addEventListener('click', closePractice)

document.querySelector('#show-hint').addEventListener('click', () => {
  const hint = document.querySelector('#practice-hint')
  const isHidden = hint.style.display === 'none'

  hint.style.display = isHidden ? 'block' : 'none'
  document.querySelector('#show-hint').textContent =
    isHidden ? 'Скрыть подсказку' : 'Показать подсказку'
})

document.querySelector('#run-practice').addEventListener('click', () => {
  if (!currentPractice) return

  const code = document.querySelector('#practice-answer').value

  document.querySelector('#practice-output').textContent = 'Выполняется...'
  document.querySelector('#practice-feedback').textContent = ''

  runner.contentWindow.postMessage({
    type: 'run-code',
    code,
    context: 'practice'
  }, '*')
})

// Обработчики уроков
document.querySelector('#back-to-course').addEventListener('click', () => {
  showPage('lessons')
})

document.querySelector('#run-code').addEventListener('click', () => {
  answerIsCorrect = false

  document.querySelector('#code-output').textContent = 'Выполняется...'
  document.querySelector('#answer-feedback').textContent = ''
  document.querySelector('#complete-lesson').style.display = 'none'

  runner.contentWindow.postMessage({
    type: 'run-code',
    code: document.querySelector('#lesson-answer').value,
    context: 'lesson'
  }, '*')
})

// Обработчики итогового теста
document.querySelector('#start-quiz').addEventListener('click', startQuiz)

document.querySelector('#quiz-answers').addEventListener('click', event => {
  const button = event.target.closest('[data-quiz-answer]')
  if (!button) return

  selectQuizAnswer(Number(button.dataset.quizAnswer))
})

document.querySelector('#next-question').addEventListener('click', nextQuizQuestion)

document.querySelector('#restart-quiz').addEventListener('click', resetQuizScreen)

// Получение результата выполнения пользовательского кода
window.addEventListener('message', event => {
  if (event.source !== runner.contentWindow) return
  if (!event.data || event.data.type !== 'code-result') return

  const result = event.data
  const actualOutput = result.output.trim()

  if (result.context === 'practice') {
    const task = practiceTasks.find(item => item.id === currentPractice)
    if (!task) return

    document.querySelector('#practice-output').textContent = result.output

    if (result.success && actualOutput === task.expectedOutput.trim()) {
      completePracticeTask(task.id)
      updatePracticeStats()
      renderPracticeList()
      renderProgressPage()

      document.querySelector('#practice-feedback').textContent =
        'Правильно! Задание выполнено успешно.'
      document.querySelector('#practice-feedback').style.color = '#15803d'
    } else {
      document.querySelector('#practice-feedback').textContent = result.success
        ? 'Программа выполнилась, но результат отличается от ожидаемого. Попробуй ещё раз.'
        : 'При выполнении программы возникла ошибка. Проверь код.'
      document.querySelector('#practice-feedback').style.color = '#dc2626'
    }

    return
  }

  if (result.context === 'lesson') {
    const lesson = lessons[currentLesson]
    if (!lesson) return

    document.querySelector('#code-output').textContent = result.output

    if (result.success && actualOutput === lesson.expectedOutput.trim()) {
      answerIsCorrect = true
      document.querySelector('#answer-feedback').textContent =
        'Правильно! Результат совпадает с ожидаемым. Теперь можно завершить урок.'
      document.querySelector('#answer-feedback').style.color = '#15803d'
      document.querySelector('#complete-lesson').style.display = 'inline-block'
    } else {
      answerIsCorrect = false
      document.querySelector('#answer-feedback').textContent = result.success
        ? 'Код выполнился, но результат не совпадает с ожидаемым. Попробуй ещё раз.'
        : 'При выполнении кода возникла ошибка. Проверь программу и попробуй снова.'
      document.querySelector('#answer-feedback').style.color = '#dc2626'
    }
  }
})

// Завершение урока
document.querySelector('#complete-lesson').addEventListener('click', () => {
  if (!answerIsCorrect || !currentLesson) return

  completeTopic(currentLesson)
  updateProgress()
  alert('Поздравляем! Урок успешно завершён.')
  showPage('home')
})

// Навигация
document.querySelectorAll('.nav-link').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => {
      item.classList.remove('active')
    })

    button.classList.add('active')
    showPage(button.dataset.page)
  })
})

// Первоначальное обновление статистики
updateProgress()
updatePracticeStats()
updateQuizStats()
