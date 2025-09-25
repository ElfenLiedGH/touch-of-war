import {SceneManager, sceneManagerBinding} from '../sceneManager';
import {GameCamera, gameCameraBinding} from '../gameCamera';
import type {Actor} from "../../features/gameObjects/actor/actor";
import {CubeActor} from "../../features/gameObjects/cube/cube.actor";
import type {Object3D} from "three";
import {GridHelper} from "../../features/assets/gridHelper/gridHelper";
import {DEFAULT_CAMERA, GameState} from "./const";
import type {EnumObject} from "@utils/types.ts";
import {Inject, Injectable} from "@di";
import {maxFPSRateBinding} from "@core/const";
import {OnSceneClick, onSceneClickBinding} from "../../features/actions/onSceneClick";

@Injectable()
export class Game {
    private sceneManager: SceneManager;
    private gameState: EnumObject<typeof GameState> = GameState.RUNNING;
    private lastTime: number = 0;
    private lastFrameTime: number = 0;
    private readonly targetFrameTime: number;
    private readonly objects = new Map<number, Actor>();
    private readonly selected = new Set<Actor>();
    private readonly objects3d = new Set<Object3D>();

    private isFirstFrameAfterPause: boolean = false;

    constructor(
        @Inject(sceneManagerBinding) sceneManager: SceneManager,
        @Inject(gameCameraBinding) gameCamera: GameCamera,
        @Inject(onSceneClickBinding) onSceneClick: OnSceneClick,
        @Inject(maxFPSRateBinding) maxFPSRate: number
    ) {

        onSceneClick.getSubscription().subscribe(intersection => {
            const actor = this.objects.get(intersection.object.id)
            if (!actor) {
                this.selected.forEach((object) => {
                    object.setDestination(intersection.point)
                })
                return;
            }
            if (this.selected.has(actor)) {
                this.selected.delete(actor);

                actor.setActive(false)
                return;
            }
            actor.setActive(true)
            this.selected.add(actor);
        })

        this.targetFrameTime = maxFPSRate;

        sceneManager.sceneCameraAdd(DEFAULT_CAMERA, gameCamera);
        sceneManager.sceneSetActiveCamera(DEFAULT_CAMERA);

        this.sceneManager = sceneManager;
        this.initDemoScene();
        this.animate(0);
    }

    public initDemoScene() {
        const gridHelper = new GridHelper();
        this.objects3d.add(gridHelper.getObjects3D());

        const cube = new CubeActor();
        this.objects.set(cube.getMesh().getId(), cube);
        this.sceneManager.sceneObjectsAdd(
            ...Array.from(this.objects3d.values()),
            ...Array.from(this.objects.values()).map(actor => actor.getMesh().getObjects3D())
        );
    }

    private animate(time: number) {
        if (this.gameState !== GameState.RUNNING) {
            return;
        }

        requestAnimationFrame((t) => this.animate(t));

        if (this.isFirstFrameAfterPause) {
            this.lastTime = time;
            this.isFirstFrameAfterPause = false;
            return;
        }

        const elapsed = time - this.lastFrameTime;
        if (elapsed < this.targetFrameTime) {
            return;
        }

        this.lastFrameTime = time - (elapsed % this.targetFrameTime);

        const deltaTime = (time - this.lastTime) / 1000;
        this.lastTime = time;

        this.objects.forEach(actor => actor.update(deltaTime));
        this.sceneManager.render();
    }

    public start() {
        this.gameState = GameState.RUNNING;
        if (this.lastTime === 0) {
            this.lastTime = performance.now();
        } else {
            this.isFirstFrameAfterPause = true;
        }
        this.animate(performance.now());
    }

    public pause() {
        this.gameState = GameState.PAUSED;
    }

    public restart() {
        this.dispose();
        this.initDemoScene();
        this.lastTime = 0;
        this.isFirstFrameAfterPause = false;
        this.gameState = GameState.INIT;
    }

    public getObject3D() {
        return this.objects3d;
    }

    public dispose() {
        this.objects3d.forEach(object3d => {
            this.sceneManager.sceneObjectsRemove(object3d);
        });
        this.objects3d.clear();
        this.objects.forEach(actor => {
            this.sceneManager.sceneObjectsRemove(actor.getMesh().getObjects3D());
            actor.dispose();
        });
        this.objects.clear();
        this.sceneManager.dispose();
    }
}