export function parseBotCommand(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^\/([a-z0-9_]+)(?:@[a-z0-9_]+)?(?:\s|$)/i);
  return match ? match[1].toLowerCase() : null;
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function safeName(user) {
  const name = String(user?.first_name ?? '').trim();
  return name ? escapeHtml(name.slice(0, 64)) : 'друг';
}
