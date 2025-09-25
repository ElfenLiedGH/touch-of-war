import {Button} from '@smwb/summer-ui'

import {useGameManager} from "@ui/di/context";
import {useGameContainerResize} from "@ui/hooks/useGameContainerResize";
import {useSceneClickedObject} from "@ui/hooks/useSceneClickedObject";

export function GameMenu() {

    const game = useGameManager()
    const rect = useGameContainerResize()
    const object3D = useSceneClickedObject()


    return (
        <div onClick={e => e.stopPropagation()}
             style={{width: '300px', height: '300px'}}>
            <h1>Game Menu</h1>
            {rect && <div>{rect.width}x{rect.height}</div>}
            {object3D && (
                <div>
                    <div>{`id: ${object3D.id}`}</div>
                    <div>{`name: ${object3D.name}`}</div>
                </div>)
            }
            <Button onClick={() =>
                game.restart()}>Restart</Button>
            <Button onClick={() =>
                game.start()}>Resume</Button>
            <Button onClick={() =>
                game.pause()}>Pause</Button>
            <div>
                <Button icon="rotate_left" onClick={() =>
                    game.pause()}/>
                <Button icon="autorenew" onClick={() =>
                    game.pause()}/>
                <Button icon="rotate_right" onClick={() =>
                    game.pause()}/>
            </div>
        </div>
    );
}