import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import handsonKit from 'handson-kit';

const repoUrl = 'https://github.com/seekseep/nestjs-rest-api-handson';

export default defineConfig({
  site: 'https://seekseep.github.io',
  base: '/nestjs-rest-api-handson',
  trailingSlash: 'always',
  integrations: [
    starlight({
      plugins: [
        handsonKit({
          repo: repoUrl,
          projectMarkers: ['ui', 'api'],
          os: {
            macos: { desc: 'Apple Silicon / Intel の Mac。ターミナルで進める' },
            windows: { desc: 'Windows 11。PowerShell 7 で進める' },
            linux: { desc: 'Ubuntu など。ふだんのシェルで進める（手順は apt で書いている）' },
          },
          // handsondo.dev にも同じ教材があるので、検索エンジンにはそちらを本物と伝える
          canonicalSite: 'https://handsondo.dev',
        }),
      ],
      title: 'NestJS で作る REST API ハンズオン',
      description: 'OpenAPI で設計してから NestJS と SQLite でメモの REST API を実装し、NestJS の形に整理する。Node.js と VS Code だけで進める',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      sidebar: [
        { label: 'はじめに', link: '/' },
        // 章を足したらここに足す（章は固定。節は autogenerate が拾う）。
        // Starlight v0.39+ では autogenerate を items 配列に入れる（label と autogenerate を同階層に書けない）。
        { label: '01. 準備', items: [{ autogenerate: { directory: '01-setup' } }] },
        { label: '02. Hello World', items: [{ autogenerate: { directory: '02-hello-world' } }] },
        { label: '03. 設計する', items: [{ autogenerate: { directory: '03-design' } }] },
        { label: '04. 実装する', items: [{ autogenerate: { directory: '04-implementation' } }] },
        { label: '05. 整理する', items: [{ autogenerate: { directory: '05-refactor' } }] },
      ],
    }),
  ],
});
