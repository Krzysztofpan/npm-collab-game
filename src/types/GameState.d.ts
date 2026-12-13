import type {Player, Character,  Act, Locations, Task} from './GameResources'
import { Dialog } from './action';

export type GameState = {
    currentAct: Act,
    currentLocation: Locations[Act][number]
    player: Player,
    allies: Character[]
    tasks: Task[],
    currentDialog: Dialog 
}