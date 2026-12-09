import fs from 'fs/promises';

const file = new URL('../data/tasks.json', import.meta.url);

export async function getTasks() {
  const text = await fs.readFile(file, 'utf8');
  return JSON.parse(text);
}

export async function saveTasks(tasks) {
  await fs.writeFile(file, JSON.stringify(tasks, null, 2));
}
