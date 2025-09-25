import { Observable, Subject } from 'rxjs';
import { shareReplay, debounceTime } from 'rxjs/operators';

export interface ResizeObserverOptions {
    debounce?: number;
    box?: 'content-box' | 'border-box';
    emitInitial?: boolean;
}

export function createResizeObserver(
    element: HTMLElement,
    options: ResizeObserverOptions = {}
): Observable<DOMRectReadOnly> {
    const {
        debounce = 100,
        box = 'content-box',
        emitInitial = true
    } = options;

    const subject = new Subject<DOMRectReadOnly>();
    const observer = new ResizeObserver(entries => {
        for (const entry of entries) {
            subject.next(entry.contentRect);
        }
    });

    observer.observe(element, { box });

    if (emitInitial) {
        subject.next(element.getBoundingClientRect());
    }

    return subject.asObservable().pipe(
        debounceTime(debounce),
        shareReplay(1)
    );
}