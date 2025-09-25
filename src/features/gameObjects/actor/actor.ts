import {GameObject} from "../gameObject";
import {state} from "./const";
import * as THREE from "three";

export abstract class Actor extends GameObject {
    protected state: typeof state = state.idle;
    protected speed = 0;
    abstract readonly maxSpeed: number;
    protected destination: THREE.Vector3 | undefined;


    protected direction: THREE.Vector3 = new THREE.Vector3(1, 1, 0);

    abstract update(deltaTime: number): void;

    public setDestination(destination: THREE.Vector3): void {
        this.destination = destination.clone()
        this.currentSpeed = 0;
    }

    public setActive(active: boolean): void {
        if (active) {
            this.getMesh().getMaterial().setValues({color: 0x0fdfff})
        } else {
            this.getMesh().getMaterial().setValues({color: 0xdfdfff})
        }

    }

    public move(deltaTime: number): void {
        if (!this.destination) {
            return;
        }

        const mesh = this.getMesh();
        const position = mesh.getPosition();

        // Вычисляем направление к цели
        const direction = new THREE.Vector3()
            .subVectors(this.destination, position)
            .normalize();

        const distance = position.distanceTo(this.destination);

        // Плавный поворот к цели
        const roteded = this.rotateTowardsTarget(direction, deltaTime);

        // Плавное ускорение и торможение
        const currentSpeed = this.calculateAdjustedSpeed(distance, roteded);
        const moveDistance = Math.min(currentSpeed * deltaTime, distance);

        // Движение в текущем направлении (не в целевом, чтобы поворот был плавным)
        const currentDirection = this.getCurrentDirection();
        const movement = currentDirection.clone().multiplyScalar(moveDistance);
        const newPosition = position.add(movement);

        mesh.setPosition(newPosition);

        if (distance <= 0.1) {
            this.destination = undefined;
            // Сбрасываем скорость при достижении цели
            this.currentSpeed = 0;
        }
    }

// Текущее направление объекта (обычно forward вектор)
    private getCurrentDirection(): THREE.Vector3 {
        const mesh = this.getMesh();
        const direction = new THREE.Vector3(0, 0, 1);
        return direction.applyQuaternion(mesh.getQuaternion());
    }

// Плавный поворот к цели
    private rotateTowardsTarget(targetDirection: THREE.Vector3, deltaTime: number): boolean {
        const mesh = this.getMesh();
        const currentDirection = this.getCurrentDirection();

        // Вычисляем угол между текущим и целевым направлением
        const angle = currentDirection.angleTo(targetDirection);

        if (angle < 0.01) {
            return true; // Уже смотрим почти точно в нужном направлении
        }

        // Ограничиваем скорость поворота
        const maxRotation = this.rotationSpeed * deltaTime;
        const rotationAmount = Math.min(angle, maxRotation);

        // Вычисляем ось вращения
        const axis = new THREE.Vector3()
            .crossVectors(currentDirection, targetDirection)
            .normalize();

        // Создаем кватернион вращения
        const quaternion = new THREE.Quaternion();
        quaternion.setFromAxisAngle(axis, rotationAmount);

        // Применяем вращение
        mesh.getQuaternion().multiplyQuaternions(quaternion, mesh.getQuaternion());
        mesh.getQuaternion().normalize();
        return false
    }

// Плавное ускорение и торможение
    private calculateAdjustedSpeed(distance: number, roteded:boolean): number {
        // Определяем фазу движения: разгон, крейсерская скорость или торможение
        const brakingDistance = this.calculateBrakingDistance();

        if (distance > brakingDistance * 1.2) {
            // Фаза разгона или крейсерской скорости
            this.currentSpeed = Math.min(this.currentSpeed + (this.acceleration * (roteded ? 1 : 0.05)), this.maxSpeed);
        } else {
            // Фаза торможения
            const targetSpeed = distance / brakingDistance * this.maxSpeed * 0.5;
            this.currentSpeed = Math.max(targetSpeed, this.currentSpeed - this.deceleration);
        }

        return this.currentSpeed;
    }

// Вычисляем дистанцию торможения
    private calculateBrakingDistance(): number {
        return (this.currentSpeed * this.currentSpeed) / (2 * this.deceleration);
    }

// Добавьте эти свойства в ваш класс:
    private currentSpeed: number = 0;
    private acceleration: number = 2; // Ускорение (единиц/сек²)
    private deceleration: number = 3; // Торможение (единиц/сек²)
    private rotationSpeed: number = Math.PI / 2; // Скорость поворота (радиан/сек)
}