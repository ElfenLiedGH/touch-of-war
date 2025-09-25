import {BindingKey} from "@core/di/binding";
import {ContainerResizeObserver} from "./containerResizeObserver";

export const CONTAINER_RESIZE_OBSERVER = Symbol('CONTAINER_RESIZE_OBSERVER');
export const containerResizeObserverBinding = new BindingKey<ContainerResizeObserver>(CONTAINER_RESIZE_OBSERVER, ContainerResizeObserver);