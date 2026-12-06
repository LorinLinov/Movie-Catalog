// import * as SecureStore from 'expo-secure-store';
// import { useState, useEffect } from "react";

// export default function useSecureState(key, initialValue) {
//     const [state, setState] = useState(initialValue);

//     useEffect(() => {
//         const loadState = async () => {
//             try {
//                 const storedState = await SecureStore.getItemAsync(key);
//                 if (storedState !== null) {
//                     setState(JSON.parse(storedState));
//                 }
//             } catch (error) {
//                 console.error("Failed to load state from SecureStore", error);
//             }
//         };

//         loadState();
//     }, [key]);

//     useEffect(() => {
//         const saveState = async () => {
//             try {
//                 await SecureStore.setItemAsync(key, JSON.stringify(state));
//             } catch (error) {
//                 console.error("Failed to save state to SecureStore", error);
//             }
//         };

//         saveState();
//     }, [key, state]);

//     return [state, setState];
// }

import * as SecureStore from 'expo-secure-store';
import { useState, useEffect } from 'react';

export default function useSecureState(key, initialValue) {
    const [state, setState] = useState(initialValue);
    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const loadState = async () => {
            try {
                const storedState = await SecureStore.getItemAsync(key);
                if (isMounted && storedState !== null) {
                    setState(JSON.parse(storedState));
                }
            } catch (error) {
                console.error('Failed to load state from SecureStore', error);
            } finally {
                if (isMounted) {
                    setHasLoaded(true);
                }
            }
        };

        loadState();

        return () => {
            isMounted = false;
        };
    }, [key]);

    useEffect(() => {
        if (!hasLoaded || state === undefined) return;

        const saveState = async () => {
            try {
                if (state === null) {
                    await SecureStore.deleteItemAsync(key);
                } else {
                    await SecureStore.setItemAsync(key, JSON.stringify(state));
                }
            } catch (error) {
                console.error('Failed to save state to SecureStore', error);
            }
        };

        saveState();
    }, [key, state, hasLoaded]);

    return [state, setState];
}
