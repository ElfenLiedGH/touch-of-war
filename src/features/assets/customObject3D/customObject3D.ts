import * as THREE from 'three';
import {userFields} from "@core/const";

export type StartPosition = [number, number, number];

export abstract class CustomObject3D {

    private static objectNumber = 0;

    private readonly objectNumber = CustomObject3D.objectNumber++;
    private readonly startPosition: StartPosition;
    private readonly mesh: THREE.Mesh;

    protected readonly geometry: THREE.BoxGeometry | THREE.PlaneGeometry;
    protected material: THREE.MeshStandardMaterial;

    protected constructor(mesh: THREE.Mesh, geometry: THREE.BoxGeometry | THREE.PlaneGeometry, material: THREE.MeshStandardMaterial, startPosition: StartPosition = [0, 0.5, 0]) {
        this.mesh = mesh;

        this.mesh.userData[userFields.objectNumber] = this.objectNumber
        this.mesh.userData[userFields.clickable] = true;

        this.geometry = geometry;
        this.material = material;
        this.startPosition = startPosition;
        this.mesh.position.set(...this.getStartPosition());
    }

    public getQuaternion(){
        return this.mesh.quaternion;
    }

    public getId(): number {
        return this.mesh.id;
    }

    public getMaterial(): THREE.MeshStandardMaterial {
        return this.material;
    }

    public getStartPosition(): StartPosition {
        return this.startPosition;
    }

    public getObjects3D() {
        return this.mesh;
    };

    public setPosition(vector: THREE.Vector3): void {
        this.mesh.position.set(vector.x, vector.y, vector.z);
    }

    public getPosition(): THREE.Vector3 {
        return this.mesh.position.clone();
    }

    public setVisible(visible: boolean): void {
        this.mesh.visible = visible;
    }

    public dispose(): void {
        this.geometry.dispose();
        this.material.dispose();
    }
}