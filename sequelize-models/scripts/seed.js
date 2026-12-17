const { sequelize, Tag, Note } = require('../models');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    const tags = await Tag.bulkCreate([
      { name: 'Учёба', color: '#a3e635' },
      { name: 'Работа', color: '#60a5fa' },
      { name: 'Личное', color: '#f0abfc' },
      { name: 'Идеи', color: '#fbbf24' }
    ]);
    await Note.bulkCreate([
      { title: 'Изучить Sequelize', content: 'Разобраться с моделями, ассоциациями и запросами.', tagId: tags[0].id, isPinned: true },
      { title: 'Сделать практику', content: 'Подготовить проект и проверить все запросы.', tagId: tags[0].id },
      { title: 'Проверить задачи', content: 'Составить список приоритетных задач на неделю.', tagId: tags[1].id },
      { title: 'Идея проекта', content: 'Создать небольшое приложение для заметок.', tagId: tags[3].id },
      { title: 'Отдохнуть', content: 'Выделить время на отдых и прогулку.', tagId: tags[2].id }
    ]);
    console.log('База создана. Добавлено категорий:', await Tag.count(), 'заметок:', await Note.count());
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}
seed();