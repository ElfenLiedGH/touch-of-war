import {Injectable, Inject} from '@di';
import {gameContainerIdBinding} from "@core/const";

@Injectable()
export class GameContainer {
    private readonly container: HTMLElement;

    constructor(
        @Inject(gameContainerIdBinding) containerId: string
    ) {
        const foundContainer = document.getElementById(containerId);
        if (!foundContainer) {
            throw new Error(`Game container with id "${containerId}" not found`);
        }
        this.container = foundContainer;
    }

    public getContainer(): HTMLElement {
        return this.container;
    }
}