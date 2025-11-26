export const topics = [
  {
    id: 'math',
    name: 'Математика',
    description: 'Алгебра, геометрия, математический анализ',
    categories: ['Алгебра', 'Геометрия', 'Тригонометрия']
  },
  {
    id: 'physics',
    name: 'Физика',
    description: 'Механика, термодинамика, оптика',
    categories: ['Механика', 'Электричество', 'Оптика']
  },
  {
    id: 'chemistry',
    name: 'Химия',
    description: 'Органическая и неорганическая химия',
    categories: ['Органическая', 'Неорганическая', 'Биохимия']
  },
  {
    id: 'history',
    name: 'История',
    description: 'Всемирная история, история России',
    categories: ['Древний мир', 'Средневековье', 'Новое время']
  }
]

export function getTopicById(id) {
  return topics.find(topic => topic.id === id)
}

