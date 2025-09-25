import React, {createContext, useContext} from 'react';
import {container, DIContainer} from '@di';
import {Game, gameBinding} from '@core/game';
import {BindingKey} from "@core/di/binding";
import {ContainerResizeObserver, containerResizeObserverBinding} from "@core/gameContainer";
import {OnSceneClick, onSceneClickBinding} from "../../actions/onSceneClick";

const DIContext = createContext<DIContainer>(container);

export const DIProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {

    return (
        <DIContext.Provider value={container}>
            {children}
        </DIContext.Provider>
    );
};

export const useDIContainer = (): DIContainer => {
    const diContainer = useContext(DIContext);
    if (!diContainer) {
        throw new Error('useDIContainer must be used within a DIProvider');
    }
    return diContainer;
};

export const useService = <V, >(token: BindingKey<V>): V => {
    const diContainer = useDIContainer();
    return diContainer.resolve<V>(token);
};

export const useGameManager = (): Game => {
    return useService<Game>(gameBinding);
};

export const useGameContainerResizeObserver = (): ContainerResizeObserver => {
    return useService<ContainerResizeObserver>(containerResizeObserverBinding);
};

export const useOnSceneClickObserver = (): OnSceneClick => {
    return useService<OnSceneClick>(onSceneClickBinding);
};