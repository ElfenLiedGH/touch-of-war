

export type EnumObject<T> = T[keyof T];
export type OptionalMethods<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;