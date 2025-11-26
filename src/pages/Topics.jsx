import { Link } from 'react-router-dom'
import { topics } from '../data/topics'

function Topics() {
  return (
    <div>
      <div className="card">
        <h2>Выберите тему для изучения</h2>
      </div>

      <div className="topic-grid">
        {topics.map(topic => (
          <Link key={topic.id} to={`/generate/${topic.id}`}>
            <div className="topic-card">
              <h3>{topic.name}</h3>
              <p style={{ color: '#666', marginBottom: '10px' }}>{topic.description}</p>
              <p style={{ fontSize: '14px', color: '#999' }}>
                Категорий: {topic.categories.length}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Topics

