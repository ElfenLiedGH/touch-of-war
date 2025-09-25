import {BindingKey} from "@core/di/binding";


const gameContainerIdKey = Symbol('gameContainerId')
export const gameContainerIdBinding = new BindingKey<string>(gameContainerIdKey);

const maxFPSRate = Symbol('maxFPSRate')
export const maxFPSRateBinding = new BindingKey<number>(maxFPSRate, 1000 / 60);



export const userFields = {
    clickable: 'clickable' ,
    objectNumber: 'objectNumber'
}