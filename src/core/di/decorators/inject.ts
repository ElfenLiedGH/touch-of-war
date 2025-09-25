import {BindingKey} from "@core/di/binding";
import {classMetadataKey} from "@core/di/const";
import {logger} from "@utils/log";

export function Inject<T>(binding: BindingKey<T>): ParameterDecorator {

    return (target: Object, propertyKey: string | symbol | undefined, parameterIndex: number) => {
        const constructor = propertyKey === undefined
            ? (target as Function)
            : (target.constructor as Function);

        let meta = constructor[classMetadataKey];
        if (!meta) {
            meta = {
                dependencies: new Map()
            }
            constructor[classMetadataKey] = meta;
        }

        meta.dependencies.set(parameterIndex, binding);


        logger.debug({propertyKey, parameterIndex, binding}, 'inject dependency')

    };
}