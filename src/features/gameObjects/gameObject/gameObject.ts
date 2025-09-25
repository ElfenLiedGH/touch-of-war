import {GreenCube} from "../../assets/kube";
import {CustomObject3D} from "../../assets/customObject3D/customObject3D";

export abstract class GameObject {


    private readonly mesh: CustomObject3D = new GreenCube()

    protected constructor(mesh?: CustomObject3D) {
        if (mesh) {
            this.mesh = mesh;
        }
    }

    public getMesh(): CustomObject3D {
        return this.mesh;
    }

    abstract update(deltaTime: number): void;

    public dispose(): void {
        this.mesh.dispose();
    }
}