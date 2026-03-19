import { createInterface } from 'readline';

export function createPrompt() {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = (question) =>
    new Promise((resolve) => {
      rl.question(question, (answer) => resolve(answer.trim()));
    });

  const close = () => rl.close();

  return { ask, close };
}
