import chalk from 'chalk';

// ── Brand Colors ──
const brand = {
  primary: chalk.hex('#00D4FF'),
  secondary: chalk.hex('#7C3AED'),
  accent: chalk.hex('#F59E0B'),
  success: chalk.hex('#10B981'),
  error: chalk.hex('#EF4444'),
  warning: chalk.hex('#F59E0B'),
  muted: chalk.hex('#6B7280'),
  text: chalk.hex('#E5E7EB'),
  link: chalk.hex('#60A5FA').underline,
  dim: chalk.hex('#4B5563'),
};

// ── Box Drawing ──
const box = {
  tl: '╭', tr: '╮', bl: '╰', br: '╯',
  h: '─', v: '│',
  lt: '├', rt: '┤',
};

function line(width = 48) {
  return brand.dim(box.lt + box.h.repeat(width) + box.rt);
}

function topBorder(width = 48) {
  return brand.dim(box.tl + box.h.repeat(width) + box.tr);
}

function bottomBorder(width = 48) {
  return brand.dim(box.bl + box.h.repeat(width) + box.br);
}

function boxLine(content, width = 48) {
  const stripped = content.replace(
    // eslint-disable-next-line no-control-regex
    /\x1B\[[0-9;]*m/g,
    ''
  );
  const pad = Math.max(0, width - stripped.length);
  return brand.dim(box.v) + ' ' + content + ' '.repeat(pad) + ' ' + brand.dim(box.v);
}

// ── Header / Banner ──
function header(title, icon = '⚡') {
  const w = 48;
  const lines = [];
  lines.push('');
  lines.push(topBorder(w));
  lines.push(boxLine('', w));

  const titleStr = `${icon}  ${title}`;
  const stripped = titleStr.replace(/\x1B\[[0-9;]*m/g, '');
  const leftPad = Math.floor((w - stripped.length) / 2);
  const centeredTitle = ' '.repeat(leftPad) + titleStr;
  lines.push(boxLine(brand.primary.bold(centeredTitle), w));

  lines.push(boxLine('', w));
  lines.push(bottomBorder(w));
  return lines.join('\n');
}

function sectionTitle(title, icon = '📋') {
  return `\n  ${icon}  ${brand.secondary.bold(title)}`;
}

function keyValue(key, value, indent = 4) {
  const pad = ' '.repeat(indent);
  return `${pad}${brand.muted(key)}  ${brand.text(value)}`;
}

function successMsg(msg) {
  return `\n  ${brand.success('●')}  ${brand.success.bold(msg)}`;
}

function errorMsg(msg) {
  return `\n  ${brand.error('●')}  ${brand.error.bold(msg)}`;
}

function warningMsg(msg) {
  return `\n  ${brand.warning('●')}  ${brand.warning.bold(msg)}`;
}

function emptyState(msg, hint) {
  const lines = [];
  lines.push(`\n  ${brand.muted('○')}  ${brand.muted(msg)}`);
  if (hint) {
    lines.push(`     ${brand.dim('→')} ${brand.dim(hint)}`);
  }
  return lines.join('\n');
}

function separator() {
  return brand.dim(`  ${'·'.repeat(44)}`);
}

export {
  brand,
  box,
  line,
  topBorder,
  bottomBorder,
  boxLine,
  header,
  sectionTitle,
  keyValue,
  successMsg,
  errorMsg,
  warningMsg,
  emptyState,
  separator,
};
