import type {EnumObject} from "@utils/types";
import {BindingType} from "./const";
import {Scope} from "../";

export type Newable<T = any> = new (...args: any[]) => T;

export type BindingSource<V> = Newable<V> | V


export type BindingTypeEnum = EnumObject<typeof BindingType>
export type ScopeEnum = EnumObject<typeof Scope>