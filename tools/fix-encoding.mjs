/**
 * Разовое восстановление файла после двойной кодировки.
 *
 * Что произошло: PowerShell 5.1 прочитал UTF-8 файл как ANSI (cp1251),
 * получил «мохибейк», и записал его обратно уже как UTF-8. Каждый
 * исходный байт превратился в символ cp1251, а тот — в 2 байта UTF-8.
 *
 * Обратное преобразование: читаем как UTF-8 → получаем строку из
 * cp1251-символов → кодируем каждый символ обратно в его cp1251-байт →
 * получаем исходные UTF-8 байты.
 *
 *   node tools/fix-encoding.mjs <файл>
 */

import fs from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('укажите файл'); process.exit(1); }

// таблица cp1251: байт → символ
const dec = new TextDecoder('windows-1251');
const byteOf = new Map();
for (let b = 0; b < 256; b++) {
  const ch = dec.decode(Uint8Array.of(b));
  if (!byteOf.has(ch)) byteOf.set(ch, b);
}

const raw = fs.readFileSync(file);
let text = raw.toString('utf8');
if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);   // снимаем BOM

const out = Buffer.alloc(text.length);
let n = 0, lost = 0;
for (const ch of text) {
  const b = byteOf.get(ch);
  if (b === undefined) { lost++; continue; }
  out[n++] = b;
}

const fixed = out.subarray(0, n);

// проверка: результат обязан быть валидным UTF-8
const check = new TextDecoder('utf-8', { fatal: true });
try {
  check.decode(fixed);
} catch (e) {
  console.error('ОТМЕНА: результат не валидный UTF-8 —', e.message);
  process.exit(1);
}

fs.writeFileSync(file, fixed);
console.log(`восстановлено: ${file}`);
console.log(`  было ${raw.length} байт → стало ${fixed.length}`);
console.log(`  символов вне cp1251 потеряно: ${lost}`);
