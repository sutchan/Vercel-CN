/**
 * git 只读查询与普通 fast-forward 推送封装
 * path: scripts/ci-loop/git.mjs
 * version: 0.45.27
 */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { ROOT } from './config.mjs';

const exec = promisify(execFile);

/** 在仓库根目录执行 git 命令并返回 stdout；失败抛出原始错误 */
export async function git(args) {
  const { stdout } = await exec('git', args, { cwd: ROOT, windowsHide: true });
  return stdout.trim();
}

export async function headSha() {
  return git(['rev-parse', 'HEAD']);
}

export async function currentBranch() {
  return git(['branch', '--show-current']);
}

export async function isCleanWorktree() {
  return !(await git(['status', '--porcelain']));
}

/** 计算工作区代码指纹，用于判断两次相同失败之间是否真的有代码改动 */
export async function codeFingerprint() {
  const status = await git(['status', '--porcelain']).catch(() => '');
  const diff = await git(['diff']).catch(() => '');
  return createHash('sha256').update(status).update('\0').update(diff).digest('hex').slice(0, 16);
}

/** 普通 fast-forward 推送，禁止任何 force 参数 */
export async function pushBranch(branch) {
  return git(['push', 'origin', branch]);
}
