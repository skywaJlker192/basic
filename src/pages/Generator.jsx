import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getTopicById } from '../data/topics'
import { generateQuestions } from '../data/questionGenerator'
import { db } from '../utils/db'

function Generator() {
  const { topicId } = useParams()
  const [topic, setTopic] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [questionCount, setQuestionCount] = useState(5)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    const foundTopic = getTopicById(topicId)
    if (foundTopic) {
      setTopic(foundTopic)
      setSelectedCategory(foundTopic.categories[0])
    }
  }, [topicId])

  useEffect(() => {
    // Загружаем сохраненные ответы
    if (questions.length > 0) {
      const savedAnswers = {}
      questions.forEach(q => {
        const saved = db.getAnswer(q.id)
        if (saved) {
          savedAnswers[q.id] = saved.answer
        }
      })
      setAnswers(savedAnswers)
    }
  }, [questions])

  const handleGenerate = () => {
    if (!selectedCategory) return

    setIsGenerating(true)
    setTimeout(() => {
      const newQuestions = generateQuestions(topicId, selectedCategory, questionCount)
      setQuestions(newQuestions)
      setIsGenerating(false)
      
      // Сохраняем сессию
      db.saveSession(topicId, selectedCategory, questionCount)
    }, 500)
  }

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
    
    // Сохраняем в БД
    db.saveAnswer(questionId, topicId, selectedCategory, value)
  }

  if (!topic) {
    return (
      <div className="card">
        <p>Тема не найдена</p>
        <Link to="/topics">
          <button className="btn" style={{ marginTop: '10px' }}>Вернуться к темам</button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="card">
        <Link to="/topics" style={{ color: '#4a90e2', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
          ← Назад к темам
        </Link>
        <h2>{topic.name}</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>{topic.description}</p>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Категория:
          </label>
          <select
            className="select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {topic.categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Количество вопросов: {questionCount}
          </label>
          <input
            type="range"
            min="3"
            max="10"
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <button
          className="btn"
          onClick={handleGenerate}
          disabled={isGenerating || !selectedCategory}
        >
          {isGenerating ? 'Генерация...' : 'Сгенерировать вопросы'}
        </button>
      </div>

      {questions.length > 0 && (
        <div className="card">
          <h3>Вопросы ({questions.length})</h3>
          {questions.map((question, index) => (
            <div key={question.id} className="question-item">
              <h3>
                Вопрос {index + 1}
                <span style={{ fontSize: '14px', color: '#666', marginLeft: '10px', fontWeight: 'normal' }}>
                  ({question.difficulty})
                </span>
              </h3>
              <p style={{ marginBottom: '10px' }}>{question.text}</p>
              <textarea
                value={answers[question.id] || ''}
                onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                placeholder="Введите ваш ответ здесь..."
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Generator

