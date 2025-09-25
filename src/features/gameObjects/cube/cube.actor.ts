import { Actor } from "../actor/actor";
import {Vector3} from "three";

// Предполагается, что у вас есть класс Vector3

export class CubeActor extends Actor {
    maxSpeed= 55;

    constructor() {
        super();
        // Скорость движения
        this.speed = 2;
    }

    update(deltaTime: number): void {
        if(this.destination){
            super.move(deltaTime);
        }
    }

    // Опционально: метод для изменения направления движения
    setDirection(direction: Vector3): void {
        this.direction = direction.normalize();
    }

    // Опционально: метод для изменения скорости
    setSpeed(speed: number): void {
        this.speed = speed;
    }
}