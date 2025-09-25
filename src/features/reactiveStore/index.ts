// core/ReactiveState.ts
import { BehaviorSubject, Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';

export class StateSlice<T> {
    private subject: BehaviorSubject<T>;

    constructor(initialState: T) {
        this.subject = new BehaviorSubject(initialState);
    }

    get value(): T {
        return this.subject.value;
    }

    get $(): Observable<T> {
        return this.subject.asObservable();
    }

    update(newValue: T | ((prev: T) => T)): void {
        const finalValue = typeof newValue === 'function'
            ? (newValue as (prev: T) => T)(this.subject.value)
            : newValue;

        if (finalValue !== this.subject.value) {
            this.subject.next(finalValue);
        }
    }

    select<R>(selector: (state: T) => R): Observable<R> {
        return this.subject.pipe(
            map(selector),
            distinctUntilChanged()
        );
    }

    destroy(): void {
        this.subject.complete();
    }
}