// Простая "БД" на localStorage
const DB_PREFIX = 'ai_study_'

export const db = {
  // Сохранить ответ
  saveAnswer(questionId, topicId, category, answer) {
    const key = `${DB_PREFIX}answer_${questionId}`
    const data = {
      questionId,
      topicId,
      category,
      answer,
      timestamp: Date.now()
    }
    localStorage.setItem(key, JSON.stringify(data))
  },

  // Получить ответ
  getAnswer(questionId) {
    const key = `${DB_PREFIX}answer_${questionId}`
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  },

  // Сохранить сессию
  saveSession(topicId, category, questionCount) {
    const sessions = db.getSessions()
    sessions.push({
      id: Date.now().toString(),
      topicId,
      category,
      questionCount,
      date: new Date().toISOString()
    })
    localStorage.setItem(`${DB_PREFIX}sessions`, JSON.stringify(sessions))
  },

  // Получить все сессии
  getSessions() {
    const data = localStorage.getItem(`${DB_PREFIX}sessions`)
    return data ? JSON.parse(data) : []
  },

  // Получить статистику
  getStatistics() {
    const sessions = db.getSessions()
    const allAnswers = []
    
    // Собираем все ответы
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(`${DB_PREFIX}answer_`)) {
        const data = JSON.parse(localStorage.getItem(key))
        allAnswers.push(data)
      }
    }

    const topics = {}
    allAnswers.forEach(answer => {
      if (!topics[answer.topicId]) {
        topics[answer.topicId] = { total: 0, answered: 0 }
      }
      topics[answer.topicId].total++
      if (answer.answer && answer.answer.trim()) {
        topics[answer.topicId].answered++
      }
    })

    return {
      totalSessions: sessions.length,
      totalQuestions: allAnswers.length,
      answeredQuestions: allAnswers.filter(a => a.answer && a.answer.trim()).length,
      topicsStats: Object.keys(topics).map(topicId => ({
        topicId,
        ...topics[topicId]
      }))
    }
  },

  // Очистить все данные
  clearAll() {
    const keys = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith(DB_PREFIX)) {
        keys.push(key)
      }
    }
    keys.forEach(key => localStorage.removeItem(key))
  }
}

