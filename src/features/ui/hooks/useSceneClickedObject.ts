import {useOnSceneClickObserver} from "@ui/di/context";
import {useEffect, useState} from "react";
import type {Object3D} from "three";

export function useSceneClickedObject() {

    const [object3d, setObject3d] = useState<Object3D | undefined>(undefined);

    const onSceneClickObserver = useOnSceneClickObserver()

    useEffect(() => {
        const subscription = onSceneClickObserver.getSubscription().subscribe((intersection) => {
            setObject3d(intersection.object);
        });
        return () => subscription.unsubscribe();
    }, []);

    return object3d

}