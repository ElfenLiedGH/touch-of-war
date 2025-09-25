import {BindingKey} from "@core/di/binding";
import type {Game} from "./game";

const GAME_TOKEN = Symbol('GAME');
export const gameBinding = new BindingKey<Game>(GAME_TOKEN)