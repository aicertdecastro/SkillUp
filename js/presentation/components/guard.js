import { isLoggedIn } from '../../business/authService.js';

export async function requireLogin() {
  if (await isLoggedIn()) return;
  location.replace('index.html');
  await new Promise(() => {});
}
