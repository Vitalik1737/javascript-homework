const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'database.sqlite'),
  logging: false
});

const Tag = sequelize.define('Tag', {
  name: { type: DataTypes.STRING(60), allowNull: false, unique: true },
  color: { type: DataTypes.STRING(7), allowNull: false, defaultValue: '#a3e635' }
}, { timestamps: true });

const Note = sequelize.define('Note', {
  title: { type: DataTypes.STRING(120), allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  isPinned: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
}, { timestamps: true });

Tag.hasMany(Note, { foreignKey: { name: 'tagId', allowNull: false }, onDelete: 'CASCADE' });
Note.belongsTo(Tag, { foreignKey: { name: 'tagId', allowNull: false } });

module.exports = { sequelize, Tag, Note };