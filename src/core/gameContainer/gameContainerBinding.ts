import {BindingKey} from "@core/di/binding";
import {GameContainer} from "./gameContainer";

export const GAME_CONTAINER = Symbol('GAME_CONTAINER');
export const gameContainerBinding = new BindingKey<GameContainer>(GAME_CONTAINER, GameContainer);