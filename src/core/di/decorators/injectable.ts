import type {EnumObject} from "@utils/types";
import {classMetadataKey, Scope} from "../const";
import {logger} from "@utils/log";

export function Injectable(options: { scope: EnumObject<typeof Scope> } = {
    scope: Scope.SINGLETON
}): ClassDecorator {
    return (target: any) => {
        let meta = target[classMetadataKey];
        if (!meta) {
            meta = {
                dependencies: new Map()
            }
            target[classMetadataKey] = meta;
        }
        meta.scope = options.scope;

        logger.debug({name: target.name, meta}, `Registered ${target.name} with dependencies`);
    };
}