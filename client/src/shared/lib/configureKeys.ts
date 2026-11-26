export const configureKeys = <Key, T extends string>(defaultKey: Key, ...keys: T[]) : Record<T, string[]> => {

    const keysObj = keys.reduce((prev, cur) => ({...prev, [cur]: [defaultKey, cur]}), {})
    
    return keysObj as Record<T, string[]>;
}