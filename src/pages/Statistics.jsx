import { useState, useEffect } from 'react'
import { db } from '../utils/db'
import { topics } from '../data/topics'

function Statistics() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const data = db.getStatistics()
    setStats(data)
  }, [])

  const getTopicName = (topicId) => {
    const topic = topics.find(t => t.id === topicId)
    return topic ? topic.name : topicId
  }

  if (!stats) {
    return <div className="loading">Загрузка статистики...</div>
  }

  return (
    <div>
      <div className="card">
        <h2>Статистика обучения</h2>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>{stats.totalSessions}</h3>
          <p>Сессий изучения</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalQuestions}</h3>
          <p>Всего вопросов</p>
        </div>
        <div className="stat-card">
          <h3>{stats.answeredQuestions}</h3>
          <p>Отвечено вопросов</p>
        </div>
        <div className="stat-card">
          <h3>
            {stats.totalQuestions > 0
              ? Math.round((stats.answeredQuestions / stats.totalQuestions) * 100)
              : 0}%
          </h3>
          <p>Процент выполнения</p>
        </div>
      </div>

      {stats.topicsStats.length > 0 && (
        <div className="card">
          <h3>Статистика по темам</h3>
          {stats.topicsStats.map(topicStat => {
            const progress = topicStat.total > 0
              ? (topicStat.answered / topicStat.total) * 100
              : 0

            return (
              <div key={topicStat.topicId} style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontWeight: 'bold' }}>{getTopicName(topicStat.topicId)}</span>
                  <span style={{ color: '#666' }}>
                    {topicStat.answered} / {topicStat.total}
                  </span>
                </div>
                <div style={{ 
                  width: '100%', 
                  height: '20px', 
                  background: '#eee', 
                  borderRadius: '10px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${progress}%`,
                    height: '100%',
                    background: '#4a90e2',
                    transition: 'width 0.3s'
                  }} />
                </div>
                <div style={{ textAlign: 'right', marginTop: '5px', color: '#666', fontSize: '14px' }}>
                  {Math.round(progress)}%
                </div>
              </div>
            )
          })}
        </div>
      )}

      {stats.totalSessions === 0 && (
        <div className="card">
          <p style={{ textAlign: 'center', color: '#666' }}>
            Начните изучать темы, чтобы увидеть статистику
          </p>
        </div>
      )}

      <div className="card">
        <button
          className="btn"
          onClick={() => {
            if (window.confirm('Вы уверены, что хотите очистить всю статистику?')) {
              db.clearAll()
              window.location.reload()
            }
          }}
          style={{ background: '#dc3545' }}
        >
          Очистить статистику
        </button>
      </div>
    </div>
  )
}

export default Statistics

