import chalk from 'chalk';
import ora from 'ora';
import { readWebsites } from '../dataManager.js';
import { searchWithAI } from '../aiService.js';
import {
  brand,
  header,
  sectionTitle,
  emptyState,
  separator,
} from '../ui.js';

function displayResults(result, query) {
  console.log(header(`TÌM KIẾM: "${query}"`, '👌'));

  // ── Matched từ danh sách cá nhân ──
  console.log(sectionTitle('Từ danh sách cá nhân', '✨'));

  if (result.matched.length === 0) {
    console.log(
      emptyState('Không tìm thấy website phù hợp trong danh sách của bạn.')
    );
  } else {
    result.matched.forEach((site, i) => {
      console.log(
        `\n    ${brand.success('▸')}  ${brand.primary.bold(site.name)}  ${brand.dim(`#${site.id}`)}`
      );
      console.log(`       ${brand.link(site.url)}`);
      console.log(`       ${brand.muted('→')} ${brand.text(site.reason)}`);
    });
  }

  // ── Gợi ý công cộng ──
  console.log(sectionTitle('Gợi ý từ AI', '💡'));

  result.suggestions.forEach((site, i) => {
    const num = brand.secondary.bold(`${i + 1}`);
    console.log(
      `\n    ${num}  ${brand.accent.bold(site.name)}`
    );
    console.log(`       ${brand.link(site.url)}`);
    console.log(`       ${brand.muted(site.description)}`);
  });

  // ── Summary ──
  if (result.summary) {
    console.log();
    console.log(separator());
    console.log(`  ${brand.dim('📋')}  ${brand.dim(result.summary)}`);
  }

  console.log();
}

export function registerFindCommand(program) {
  program
    .command('find <query...>')
    .description('Tìm kiếm website bằng AI (từ danh sách cá nhân + gợi ý)')
    .action(async (queryParts) => {
      const query = queryParts.join(' ');

      const spinner = ora({
        text: brand.primary(' Đang gọi AI để tìm kiếm...'),
        spinner: 'dots12',
        color: 'cyan',
      }).start();

      try {
        const websites = readWebsites();

        if (websites.length === 0) {
          spinner.warn(
            brand.warning(' Danh sách trống — AI sẽ chỉ gợi ý website công cộng.')
          );
        }

        const result = await searchWithAI(websites, query);

        spinner.succeed(brand.success(' Tìm kiếm hoàn tất!'));

        displayResults(result, query);
      } catch (error) {
        spinner.fail(brand.error(' Tìm kiếm thất bại'));
        console.log(brand.error(`\n  ● ${error.message}\n`));
      }
    });
}
