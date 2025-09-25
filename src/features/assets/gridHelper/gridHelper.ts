import * as THREE from 'three';
import {type StartPosition} from "../customObject3D/customObject3D";
import {userFields} from "@core/const";

export class GridHelper {
    private readonly gridHelper: THREE.GridHelper;

    constructor(startPosition?: StartPosition) {
        this.gridHelper = new THREE.GridHelper(100, 100, 0xFF0000, 0x7CFC00);
        this.gridHelper.position.y = startPosition?.[1] ?? 0.01;
        this.gridHelper.userData[userFields.clickable] = true;
    }

    public getObjects3D() {
        return this.gridHelper;
    }
}