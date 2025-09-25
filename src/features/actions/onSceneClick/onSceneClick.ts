import * as THREE from 'three';
import {GameCamera, gameCameraBinding} from "@core/gameCamera";
import {SceneManager, sceneManagerBinding} from "@core/sceneManager";
import {Injectable, Inject} from "@di";
import {userFields} from "@core/const";
import {Observable, Subject} from "rxjs";

@Injectable()
export class OnSceneClick {
    private readonly gameCamera: GameCamera
    private readonly sceneManager: SceneManager
    private readonly raycaster = new THREE.Raycaster()
    private readonly mouse = new THREE.Vector2();
    private readonly subject = new Subject<THREE.Intersection>();
    constructor(
        @Inject(gameCameraBinding) gameCamera: GameCamera,
        @Inject(sceneManagerBinding) sceneManager: SceneManager
    ) {
        this.gameCamera = gameCamera;
        this.sceneManager = sceneManager;
        window.addEventListener('click', (e) => this.onClick(e.clientX, e.clientY));
        window.addEventListener('touchstart', (event) => {
            event.preventDefault();
            const {clientX, clientY} = event.touches[0];
            this.onClick(clientX, clientY);
        });
    }

    private onClick(clientX: number, clientY: number) {
        const rect = this.sceneManager.getBoundingClientRect();
        this.mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.mouse,
            this.gameCamera.getCamera());
        const clickableObjects = this.sceneManager.getChildren()
            .filter(child => child.userData[userFields.clickable]);
        const intersects = this.raycaster.intersectObjects(
            clickableObjects,
        );
        intersects.forEach(intersect => {
            this.subject.next(intersect)
        })
    }

    public getSubscription(): Observable<THREE.Intersection>{
        return this.subject;
    }
}