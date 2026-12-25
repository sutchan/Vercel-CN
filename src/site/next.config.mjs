/**
 * 展示页 Next 配置：静态导出，产物由 scripts/build-site.mjs 复制到 site/
 * path: src/site/next.config.mjs
 * version: 0.45.20
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');

export default {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
  outputFileTracingRoot: root,
  // 固定构建 ID，保证静态导出可复现（CI git diff --exit-code 门禁）
  generateBuildId: () => 'vercel-cn-site',
  experimental: {
    // Windows 下静态导出偶发 EPERM（新文件被扫描/占用），重试以规避瞬时写冲突
    staticGenerationRetryCount: 3,
  },
};
