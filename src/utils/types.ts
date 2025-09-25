export type WorldPosition = { x: number; y: number; z: number };

export interface IGameUnit {
    id: number;
    type: 'infantry' | 'tank' | 'logistics';
    position: WorldPosition;
    health: number;
    maxHealth: number;
    // ... другие свойства
}

export type GamePhase = 'planning' | 'simulation';

export type EnumObject<T> = T[keyof T];