import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {App} from "./app";
import {container} from '@di';
import {Game, gameBinding} from '@core/game';
import {gameContainerIdBinding} from "@core/const";
import {OnSceneClick, onSceneClickBinding} from "./features/actions/onSceneClick";

function bootstrap() {
    try {


        container.bind(gameContainerIdBinding).toConstant('game-container');
        container.bind(gameBinding).toClass(Game);
        container.bind(onSceneClickBinding).toClass(OnSceneClick);
        container.resolve(onSceneClickBinding);

        container.resolve(gameBinding).start();

        // const game = container.resolve(Game);
        // console.log('ggg', game)
        // console.log('Game started successfully!');
        // return game;
    } catch (error) {
        console.error('Failed to start game:', error);
        throw error;
    }
}

// Функция для обновления контента
function updateContent() {
    document.removeEventListener('DOMContentLoaded', bootstrap);
    document.addEventListener('DOMContentLoaded', bootstrap);
}

updateContent();


const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
    const root = createRoot(rootElement);
    root.render(
        <StrictMode>
            <App/>
        </StrictMode>
    );
}
