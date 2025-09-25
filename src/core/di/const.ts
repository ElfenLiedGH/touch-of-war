export const Scope = {
    SINGLETON: 'singleton',
    TRANSIENT: 'transient'
} as const

export const classMetadataKey = Symbol('classMetadataKey')