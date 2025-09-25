import * as THREE from 'three';
import {CustomObject3D, type StartPosition} from "../customObject3D/customObject3D";

export class GreenCube extends CustomObject3D {

    constructor(startPosition?: StartPosition) {
        // Создаем геометрию куба 1x1x1 метр
        const geometry = new THREE.BoxGeometry(2, 2, 2);

        // Создаем зеленый материал
        const material = new THREE.MeshStandardMaterial({
            color: 0x0fff00, // Зеленый цвет
            metalness: 0.3,
            roughness: 0.4
        });
        super(new THREE.Mesh(geometry, material),geometry, material, startPosition);
    }

    // Метод для изменения цвета куба (опционально)
    setColor(color: number): void {
        this.material.color.set(color);
    }
}