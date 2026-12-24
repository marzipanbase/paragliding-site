// Єдине місце для контактів і меню. Порожнє значення = на сайті не показується.
export const site = {
  name: 'Paragliding.com.ua',
  // Поки false, усі сторінки закриті від Google. Перед запуском змінити на true.
  launched: false,
  phone: '', // формат +380XXXXXXXXX
  telegram: '', // https://t.me/...
  instagram: '', // https://instagram.com/...
  email: '',
  location: '', // місто або місце польотів
};

export const menu = [
  { href: '/tandem/', label: 'Політ у тандемі' },
  { href: '/kursy/', label: 'Курси' },
  { href: '/kontakty/', label: 'Контакти' },
];
