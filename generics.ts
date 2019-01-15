// 2019: this is as far as TS 3.x generics go for me.
// No conditional types yet — just inference + constraints.

export function identity<T>(value: T): T {
  return value;
}

export function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

// K extends keyof T is the pattern I used everywhere
// in frontstack-testing.
export function pick<
  T extends object,
  K extends keyof T
>(obj: T, keys: readonly K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}

export function omit<
  T extends object,
  K extends keyof T
>(obj: T, keys: readonly K[]): Omit<T, K> {
  const clone: Record<string, unknown> = { ...obj };
  for (const k of keys) delete clone[k as string];
  return clone as Omit<T, K>;
}
