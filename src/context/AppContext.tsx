import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { INITIAL_STATE } from '../types';
import type { AppState } from '../types';
import { calculateOutputs } from '../utils/calculator';

interface AppContextType {
    state: AppState;
    outputs: ReturnType<typeof calculateOutputs>;
    updateSection: <K extends keyof AppState>(section: K, data: Partial<AppState[K]>) => void;
    resetState: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AppState>(INITIAL_STATE);

    // Calculate outputs whenever state changes
    const outputs = React.useMemo(() => calculateOutputs(state), [state]);

    const updateSection = <K extends keyof AppState>(section: K, data: Partial<AppState[K]>) => {
        setState(prev => ({
            ...prev,
            [section]: {
                ...(prev[section] as unknown as object),
                ...data
            }
        }));
    };

    const resetState = () => {
        setState(INITIAL_STATE);
    };

    return (
        <AppContext.Provider value={{ state, outputs, updateSection, resetState }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
