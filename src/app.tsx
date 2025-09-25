import {GameMenu} from "@ui/gameMenu/gameMenu";
import {DIProvider} from "@ui/di/context";


export function App() {
    return (
        <DIProvider>
            <GameMenu/>
        </DIProvider>
    );
}


