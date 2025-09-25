import {BindingKey} from "@core/di/binding";
import {OnSceneClick} from './onSceneClick'

const ON_SCENE_CLICK = Symbol('onSceneClick');
export const onSceneClickBinding = new BindingKey(ON_SCENE_CLICK, OnSceneClick);