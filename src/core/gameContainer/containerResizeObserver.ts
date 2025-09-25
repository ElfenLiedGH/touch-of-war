import {Inject, Injectable} from "@di";
import {gameContainerBinding} from "./gameContainerBinding";
import {GameContainer} from "./gameContainer";
import {createResizeObserver} from "@utils/createResizeObserver";
import {Observable} from "rxjs";
import {maxFPSRateBinding} from "@core/const";

@Injectable()
export class ContainerResizeObserver {

    private readonly subscription: Observable<DOMRectReadOnly>

    constructor(
        @Inject(gameContainerBinding) gameContainer: GameContainer,
        @Inject(maxFPSRateBinding) maxFPSRate: number
    ) {
        this.subscription = createResizeObserver(gameContainer.getContainer(), {
            debounce: maxFPSRate
        })
    }

    public getSubscription(): Observable<DOMRectReadOnly> {
        return this.subscription
    }
}