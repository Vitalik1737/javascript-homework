import { Note, Tag } from '../models/server';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let notes: any[] = [];
  let categoriesCount = 0;
  let databaseReady = false;
  try {
    const { sequelize } = await import('../models/server');
    await sequelize.authenticate();
    notes = await Note.findAll({ include: [{ model: Tag, attributes: ['name', 'color'] }], order: [['id', 'ASC']] });
    categoriesCount = await Tag.count();
    databaseReady = true;
  } catch (error) {
    console.error('Database is not initialized. Run npm run seed.', error);
  }
  return <main>
    <div className="eyebrow">Sequelize · Next.js · SQLite</div>
    <h1>Заметки,<br/>которые в порядке.</h1>
    <p className="lead">Демонстрационный проект для работы с моделями Sequelize, связью один-ко-многим и базовыми запросами к базе данных.</p>
    <div className="stats">
      <div className="stat">Моделей: <strong>2</strong></div>
      <div className="stat">Категорий: <strong>{categoriesCount}</strong></div>
      <div className="stat">Заметок: <strong>{notes.length}</strong></div>
      <div className="stat">База: <strong>{databaseReady ? 'подключена' : 'не инициализирована'}</strong></div>
    </div>
    <h2>Последние заметки</h2>
    <section className="grid">
      {notes.map((note) => <article key={note.id}>
        <span className="tag">{note.Tag?.name ?? 'Без категории'}</span>
        <h2>{note.title}</h2>
        <p>{note.content}</p>
      </article>)}
    </section>
    <footer>NoteFlow · Учебный проект · Быстров Виталий · группа 07-23</footer>
  </main>;
}