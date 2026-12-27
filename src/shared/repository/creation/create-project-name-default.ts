import { getRuntimePathBasename } from '../../file-access/cross-platform-path'

export type CreateProjectNameMode = 'auto' | 'manual' | 'cleared'

export function getCreateProjectNameFromPath(pathValue: string): string {
  const trimmed = pathValue.trim()
  if (!trimmed) {
    return ''
  }
  const baseName = getRuntimePathBasename(trimmed)
  if (
    !baseName ||
    baseName === '.' ||
    baseName === '..' ||
    baseName === '~' ||
    /^[A-Za-z]:$/.test(baseName) ||
    /[\\/]/.test(baseName)
  ) {
    return ''
  }
  return baseName
}

export function resolveCreateProjectDefaultName({
  parentPath,
  enclosingGitRepo
}: {
  parentPath: string
  enclosingGitRepo?: string | null
}): string {
  const gitName = enclosingGitRepo ? getCreateProjectNameFromPath(enclosingGitRepo) : ''
  if (gitName) {
    return gitName
  }
  return getCreateProjectNameFromPath(parentPath)
}

export function nextCreateProjectNameModeAfterInput(value: string): CreateProjectNameMode {
  return value.trim() ? 'manual' : 'cleared'
}
