import * as THREE from 'three';
import {GameCamera} from "../gameCamera";
import {Injectable, Inject} from "@di";
import {
    ContainerResizeObserver,
    containerResizeObserverBinding,
    GameContainer,
    gameContainerBinding
} from "../gameContainer";

@Injectable()
export class SceneManager {
    private readonly scene: THREE.Scene;
    private renderer: THREE.WebGLRenderer;
    private readonly gameCameras = new Map<string, GameCamera>();
    private activeCamera: string | undefined;

    constructor(
        @Inject(gameContainerBinding) gameContainer: GameContainer,
        @Inject(containerResizeObserverBinding) containerResizeObserver: ContainerResizeObserver
    ) {

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xaaaaaa);

        const container = gameContainer.getContainer();
        this.renderer = new THREE.WebGLRenderer({antialias: true});
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(this.renderer.domElement);

        const ambientLight = new THREE.AmbientLight(0x404040);
        this.scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(1, 1, 1);
        this.scene.add(directionalLight);

        containerResizeObserver.getSubscription().subscribe(rect => {
            this.onWindowResize(rect)
        })
    }

    private onWindowResize({width, height}: DOMRectReadOnly) {
        this.renderer.setSize(width, height);
    }

    private getActiveCamera() {
        if (!this.activeCamera) {
            throw new Error('active camera is not set')
        }
        const camera = this.gameCameras.get(this.activeCamera);
        if (!camera) {
            throw new Error(`camera ${this.activeCamera} not found`)
        }
        return camera;
    }

    public sceneObjectsAdd(...object: THREE.Object3D[]) {
        this.scene.add(...object);
    }

    public sceneObjectsRemove(...object: THREE.Object3D[]) {
        this.scene.remove(...object);
    }

    public sceneCameraAdd(name: string, camera: GameCamera) {
        if (this.gameCameras.has(name)) {
            throw new Error(`Camera ${name} already exists`)
        }
        this.gameCameras.set(name, camera);
    }

    public sceneCameraRemove(name: string) {
        this.gameCameras.delete(name);
    }

    public getChildren() {
        return this.scene.children;
    }

    public sceneSetActiveCamera(name: string) {
        if (!this.gameCameras.has(name)) {
            throw new Error(`Camera ${name} not found`)
        }
        this.activeCamera = name;
    }

    public render() {
        this.renderer.render(this.scene, this.getActiveCamera().getCamera());
    }

    public dispose(): void {
        this.renderer.dispose();
    }

    public getBoundingClientRect() {
        return this.renderer.domElement.getBoundingClientRect();
    }
}