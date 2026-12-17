const { sequelize, Tag, Note } = require('../models');

async function runQueries() {
  try {
    await sequelize.authenticate();
    console.log('1. Все заметки:');
    console.log((await Note.findAll()).map(n => n.toJSON()));

    console.log('2. Заметка по первичному ключу (id=1):');
    console.log((await Note.findByPk(1))?.toJSON() ?? 'Не найдена');

    console.log('3. Фильтр по полю isPinned=true:');
    console.log((await Note.findAll({ where: { isPinned: true } })).map(n => n.toJSON()));

    console.log('4. Заметки вместе с категорией (include):');
    console.log((await Note.findAll({ include: [{ model: Tag, attributes: ['name', 'color'] }] })).map(n => n.toJSON()));

    console.log('5. Создание новой заметки:');
    const personalTag = await Tag.findOne({ where: { name: 'Личное' } });
    const created = await Note.create({
      title: 'Новая заметка из create()',
      content: 'Запись добавлена отдельным запросом Sequelize.',
      tagId: personalTag.id
    });
    console.log(created.toJSON());
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}
runQueries();