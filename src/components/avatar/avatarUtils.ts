export function nextInList<T>(list: readonly T[], value: T): T {
  const index = list.indexOf(value)
  return list[(index + 1) % list.length]
}

export function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

export function toDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function randomSeed(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`
}
