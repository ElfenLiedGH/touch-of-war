import * as THREE from "three";
import {Inject, Injectable, Scope} from "@di";
import {
    ContainerResizeObserver,
    containerResizeObserverBinding,
    GameContainer,
    gameContainerBinding
} from "../gameContainer";
import {logger} from "@utils/log";

@Injectable({scope: Scope.SINGLETON})
export class GameCamera {
    private readonly camera: THREE.OrthographicCamera;
    private cameraWidth = 50;

    constructor(
        @Inject(gameContainerBinding) gameContainer: GameContainer,
        @Inject(containerResizeObserverBinding) containerResizeObserver: ContainerResizeObserver
    ) {
        const container = gameContainer.getContainer();
        const aspectRatio = container.clientWidth / container.clientHeight;
        const cameraHeight = this.cameraWidth / aspectRatio;
        this.camera = new THREE.OrthographicCamera(
            -this.cameraWidth / 2, this.cameraWidth / 2,
            cameraHeight / 2, -cameraHeight / 2,
            1, 1000
        );

        this.camera.position.set(50, 50, 50);
        this.camera.lookAt(0, 0, 0);
        containerResizeObserver.getSubscription().subscribe(rect => {
            this.onWindowResize(rect)
        })
    }

    private onWindowResize({width, height}: DOMRectReadOnly) {
        const aspectRatio = width / height;
        logger.debug({aspectRatio, width, height}, `camera aspect ratio changed`)
        this.setAspectRatio(aspectRatio);
    }

    public setAspectRatio(aspectRatio: number): void {
        const cameraHeight = this.cameraWidth / aspectRatio;
        this.camera.left = -this.cameraWidth / 2;
        this.camera.right = this.cameraWidth / 2;
        this.camera.top = cameraHeight / 2;
        this.camera.bottom = -cameraHeight / 2;
        this.camera.updateProjectionMatrix();
    }

    public getCamera(): THREE.OrthographicCamera {
        return this.camera;
    }
}