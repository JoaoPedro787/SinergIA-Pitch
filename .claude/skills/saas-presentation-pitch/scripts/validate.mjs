// Config validation: every field shown on screen is mandatory, so leftovers of another product can never leak into a video.
import fs from 'node:fs';
import path from 'node:path';
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
export function validate(c, dir) {
  const errors = [], warnings = [], need = (...ps) => ps.forEach(p => { const v = get(c, p); if (v == null || v === '') errors.push(`falta "${p}"`); });
  const count = (p, n) => { const v = get(c, p); if (!Array.isArray(v) || v.length < n) errors.push(`"${p}" precisa de ${n} itens (tem ${Array.isArray(v) ? v.length : 0})`); };
  const len = (p, max, why) => { const v = get(c, p); if (typeof v === 'string' && v.length > max) warnings.push(`"${p}" tem ${v.length} caracteres (ideal ≤ ${max}): ${why}`); };
  need('brand.name', 'brand.tagline', 'brand.primary', 'hook.question', 'reveal.line', 'reveal.accent', 'object.title', 'object.subtitle', 'object.card', 'app.help', 'app.upgrade', 'app.button', 'app.or', 'app.prompt', 'feature.kicker', 'feature.title', 'payoff.accent', 'payoff.rest', 'payoff.notificationTitle');
  if (c.brand?.primary && !/^#[0-9a-f]{6}$/i.test(c.brand.primary)) errors.push('"brand.primary" deve ser #rrggbb');
  count('hook.messages', 6); count('app.nav', 5); count('chat.headline', 3); count('payoff.notifications', 4);
  if (!c.payoff?.activity?.image) need('payoff.activity.title', 'payoff.activity.subtitle');
  if (!c.chat?.image) { need('chat.title', 'chat.agent', 'chat.role', 'chat.you', 'chat.ai', 'chat.placeholder', 'chat.footer'); count('chat.messages', 3); }
  if (!c.dashboard?.image) { need('dashboard.logo', 'dashboard.title', 'dashboard.search', 'dashboard.cardsTitle', 'dashboard.seeAll', 'dashboard.listTitle', 'dashboard.chartTitle', 'dashboard.pieTitle'); count('dashboard.cards', 2); count('dashboard.list', 3); count('dashboard.bars', 7); count('dashboard.pie', 4); count('dashboard.legend', 2); count('dashboard.footer', 2); }
  if (!c.dashboard?.floats) errors.push('falta "dashboard.floats"'); else {
    const f = 'dashboard.floats.'; if (!get(c, f + 'sales.image')) { need(f + 'sales.title', f + 'sales.value', f + 'sales.badge', f + 'sales.range'); count(f + 'sales.axis', 3); count(f + 'sales.days', 5); count(f + 'sales.breakdown', 3); }
    if (!get(c, f + 'report.image')) { need(f + 'report.title', f + 'report.filter'); count(f + 'report.slices', 3); }
    if (!get(c, f + 'mobile.image')) { need(f + 'mobile.title', f + 'mobile.cardsTitle', f + 'mobile.add', f + 'mobile.chartTitle', f + 'mobile.chartValue'); if (!c.dashboard.cards) count('dashboard.cards', 2); }
  }
  len('hook.question', 22, 'a pergunta é lida em ~2 s'); len('reveal.line', 18, 'encolhe ao lado da pasta'); len('reveal.accent', 18, 'aparece por pouco mais de 1 s'); len('feature.kicker', 12, 'fica 0,8 s na tela'); len('feature.title', 24, 'digitada em 0,5 s'); len('brand.tagline', 42, 'entra palavra por palavra'); len('brand.name', 16, 'o logo perde impacto');
  (c.hook?.messages || []).forEach((m, i) => { if (m.length > 30) warnings.push(`hook.messages[${i}] tem ${m.length} caracteres (ideal ≤ 30): a fonte da pílula vai encolher`); });
  (c.payoff?.notifications || []).forEach((m, i) => { if (m.length > 40) warnings.push(`payoff.notifications[${i}] tem ${m.length} caracteres (ideal ≤ 40)`); });
  (c.chat?.headline || []).forEach((m, i) => { if (m.length > 10) warnings.push(`chat.headline[${i}] tem ${m.length} caracteres (ideal ≤ 10): o título inteiro encolhe`); });
  // image paths are written as /project/<relative path>
  const walk = o => { for (const v of Object.values(o || {})) { if (v && typeof v === 'object') walk(v); else if (typeof v === 'string' && v.startsWith('/project/') && !fs.existsSync(path.join(dir, v.slice(9)))) errors.push(`arquivo não encontrado: ${path.join(dir, v.slice(9))}`); } }; walk(c);
  return { errors, warnings };
}
