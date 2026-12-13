import { GameState } from "./GameState"


export type Action<Args extends unknown[]> = (...args: Args) => {info: string, gameState: Partial<GameState>}

export type Option = {
    info: string | null 
    consequencses?: {
        res: string | null
        action: Action<unknown[]>
    },
    nextDialog?: () => Dialog,
}

export type Dialog = {
    title?: string
    description: string[],
    possibilities: Option[] 
}
