'use client';

import { useEffect, useMemo, useState } from 'react';
import { COURSE_MODULES, type ModuleTrack } from '@/data/modules';
import ModuleCard from './ModuleCard';

const STORAGE_KEY = 'module-favorites';

export default function Catalog() {
  const [q, setQ] = useState('');
  const [track, setTrack] = useState<'Все' | ModuleTrack>('Все');
  const [sort, setSort] = useState<'asc' | 'desc'>('asc');
  const [only, setOnly] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  // Сначала читаем сохранённое состояние, затем разрешаем запись,
  // чтобы начальный пустой массив не перезаписал Local Storage.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setFavorites(parsed.filter((id): id is number => Number.isInteger(id)));
        }
      }
    } catch {
      setFavorites([]);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, ready]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const items = useMemo(() => {
    return COURSE_MODULES
      .filter((item) => item.title.toLowerCase().includes(q.trim().toLowerCase()))
      .filter((item) => track === 'Все' || item.track === track)
      .filter((item) => !only || favorites.includes(item.id))
      .sort((a, b) => sort === 'asc' ? a.hours - b.hours : b.hours - a.hours);
  }, [q, track, sort, only, favorites]);

  return (
    <main className="wrap">
      <section className="hero">
        <span>УЧЕБНАЯ ПРОГРАММА</span>
        <h1>Каталог учебных модулей</h1>
        <p>Изучайте направления, выбирайте свой темп и сохраняйте интересные темы.</p>
        <b>06 модулей · 03 направления · 120 часов</b>
      </section>

      <section className="filters" aria-label="Фильтры каталога">
        <input
          aria-label="Поиск по названию"
          placeholder="Поиск по названию..."
          value={q}
          onChange={(event) => setQ(event.target.value)}
        />
        <select
          aria-label="Категория"
          value={track}
          onChange={(event) => setTrack(event.target.value as 'Все' | ModuleTrack)}
        >
          <option value="Все">Все направления</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Инструменты">Инструменты</option>
        </select>
        <select
          aria-label="Сортировка"
          value={sort}
          onChange={(event) => setSort(event.target.value as 'asc' | 'desc')}
        >
          <option value="asc">Сначала меньше часов</option>
          <option value="desc">Сначала больше часов</option>
        </select>
        <button type="button" aria-pressed={only} onClick={() => setOnly((value) => !value)}>
          {only ? '★' : '☆'} Только избранное ({favorites.length})
        </button>
      </section>

      <h2>{only ? 'Избранные модули' : 'Все модули'} · {items.length}</h2>
      <div className="grid">
        {items.length > 0 ? (
          items.map((item) => (
            <ModuleCard
              key={item.id}
              {...item}
              favorite={favorites.includes(item.id)}
              toggle={toggleFavorite}
            />
          ))
        ) : (
          <p role="status">Модули не найдены. Измените запрос или фильтры.</p>
        )}
      </div>
    </main>
  );
}
