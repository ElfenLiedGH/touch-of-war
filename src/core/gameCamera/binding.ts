import {BindingKey} from "@core/di/binding";
import {GameCamera} from './gameCamera'

export const GAME_CAMERA = Symbol('GAME_CAMERA');
export const gameCameraBinding = new BindingKey<GameCamera>(GAME_CAMERA, GameCamera);