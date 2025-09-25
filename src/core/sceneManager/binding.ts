import {BindingKey} from "@core/di/binding";
import {SceneManager} from './sceneManager'

const SCENE_MANAGER = Symbol('SCENE_MANAGER');
export const sceneManagerBinding = new BindingKey<SceneManager>(SCENE_MANAGER, SceneManager);