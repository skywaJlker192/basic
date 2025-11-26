import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <div className="card">
        <h2>Добро пожаловать в AI Study Helper</h2>
        <p style={{ marginBottom: '20px' }}>
          Это базовая версия приложения для генерации вопросов по различным темам.
        </p>
        <Link to="/topics">
          <button className="btn">Начать изучение</button>
        </Link>
      </div>

      <div className="card">
        <h3>Возможности:</h3>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>Выбор темы для изучения</li>
          <li>Генерация вопросов</li>
          <li>Сохранение ответов</li>
          <li>Просмотр статистики</li>
        </ul>
      </div>
    </div>
  )
}

export default Home

