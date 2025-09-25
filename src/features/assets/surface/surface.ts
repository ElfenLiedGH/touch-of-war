import * as THREE from 'three';
import {CustomObject3D, type StartPosition} from "../customObject3D/customObject3D.ts";

export class Surface extends CustomObject3D {

    constructor(startPosition?: StartPosition) {
        const planeMaterial = new THREE.MeshStandardMaterial({
            color: 0x888888,
            side: THREE.DoubleSide,
            wireframe: false
        });
        const planeGeometry = new THREE.PlaneGeometry(10, 10)
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        super(plane, planeGeometry, planeMaterial, startPosition);
    }
}