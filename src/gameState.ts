import {  Introduction} from './actions/act1.ts';

import type { Player } from "./types/GameResources.d.ts"
import type { GameState } from "./types/GameState.d.ts"


export const createInitialGameState = (playerName: Player['name']): GameState => {

    Introduction.description = (Introduction.description as string[]).map((text) => text.replaceAll('[player]', playerName))
    const initialGameState: GameState = {
        allies: [],
        currentDialog: Introduction,
        currentAct: 'act1',
        currentLocation: 'Dom',
        player: {
            equipment: [],
            name: playerName,
            cash: 0,
            stats: {
                hp: 8,
                inteligence: 50,
                strength: 3
            }
        },
        tasks: []
    }

    return initialGameState
}
