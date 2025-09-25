import type {BindingKey, Token} from "./types";

export function BindKey<T>(token: Token, source: T): BindingKey<T> {
    return {token, source}
}