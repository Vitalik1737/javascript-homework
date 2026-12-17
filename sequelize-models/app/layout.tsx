import './globals.css';

export const metadata = {
  title: 'NoteFlow — заметки',
  description: 'Демонстрационный проект Sequelize: заметки и категории'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}