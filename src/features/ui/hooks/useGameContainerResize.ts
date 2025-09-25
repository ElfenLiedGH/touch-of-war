import {useGameContainerResizeObserver} from "@ui/di/context";
import {useEffect, useState} from "react";

export function useGameContainerResize() {

    const [rect, setRect] = useState<DOMRectReadOnly | undefined>(undefined);

    const gameContainerResizeObserver = useGameContainerResizeObserver()

    useEffect(() => {
        const subscription = gameContainerResizeObserver.getSubscription().subscribe((rect) => {
            setRect(rect);
        });
        return () => subscription.unsubscribe();
    }, []);

    return rect

}