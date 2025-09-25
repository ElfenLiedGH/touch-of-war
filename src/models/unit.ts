import * as THREE from 'three';
import type {WorldPosition, IGameUnit} from '../utils/types';

export class Unit implements IGameUnit {
    id: number;
    type: 'infantry' | 'tank' | 'logistics';
    position: WorldPosition;
    health: number;
    maxHealth: number;
    mesh: THREE.Mesh; // 3D объект

    constructor(data: IGameUnit) {
        this.id = data.id;
        this.type = data.type;
        this.position = data.position;
        this.health = data.health;
        this.maxHealth = data.maxHealth;

        // Примитивная графика - цветные кубы
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        let material: THREE.Material;

        switch (this.type) {
            case 'infantry':
                material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }); // Зеленый
                break;
            case 'tank':
                material = new THREE.MeshBasicMaterial({ color: 0x0000ff }); // Синий
                geometry.scale(1.5, 0.7, 2); // Сделать его更像танк
                break;
            case 'logistics':
                material = new THREE.MeshBasicMaterial({ color: 0xffff00 }); // Желтый
                break;
            default:
                material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        }

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.set(this.position.x, this.position.y, this.position.z);

        // Можно добавить вспомогательную метку или здоровье над юнитом позже
    }

    updatePosition(newPos: WorldPosition) {
        this.position = newPos;
        this.mesh.position.set(newPos.x, newPos.y, newPos.z);
    }
}