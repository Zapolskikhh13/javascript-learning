
const STORAGE_KEY = 'completedTopics'
const PRACTICE_STORAGE_KEY = 'completedPracticeTasks'

// Получить выполненные уроки
export function getCompletedTopics() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
}

// Получить процент прохождения уроков
export function getProgressPercentage(totalTopics) {
  const completed = getCompletedTopics()

  if (totalTopics === 0) {
    return 0
  }

  return Math.round(completed.length / totalTopics * 100)
}

// Отметить урок как выполненный
export function completeTopic(number) {
  const completed = getCompletedTopics()

  if (!completed.includes(number)) {
    completed.push(number)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }

  return completed
}

// Получить выполненные практические задания
export function getCompletedPracticeTasks() {
  return JSON.parse(
    localStorage.getItem(PRACTICE_STORAGE_KEY) || '[]'
  )
}

// Отметить практическое задание как выполненное
export function completePracticeTask(id) {
  const completed = getCompletedPracticeTasks()

  if (!completed.includes(id)) {
    completed.push(id)
    localStorage.setItem(
      PRACTICE_STORAGE_KEY,
      JSON.stringify(completed)
    )
  }

  return completed
}
