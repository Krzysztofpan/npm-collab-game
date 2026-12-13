
import { gameState } from "../interface/interface.ts";
import type { Dialog } from "../types/action.d.ts";
import { act2Introduction } from "./act2.ts";
import {  addAlly, addTasks, changeAct } from "./actions.ts";

const acceptRabin: Dialog = {
    description: [
        "Rabin: Dobra w takim razie poszukaj jeszcze jednej osoby i zbudujemy dream team",
        `[player]: "Dobra`
    ],
    possibilities: [
        {info: null, consequencses: {
            action: () => {
                const {gameState, info} = addTasks('sojusz_1')
                const {gameState: gameState2, info: info2} = changeAct("act2")

                return {gameState: {...gameState, ...gameState2}, info: [info, info2].join('\n')}
            },
            res: null
        },
        nextDialog: () => act2Introduction
        }
    ],
}

export const Introduction: Dialog = {
    title: 'Wprowadzenie',
    description: [
        `Piątkowy wieczór, nie byłeś dziś w szkole ze względu na sytuacje zdrowotną,
        dlatego teraz siedzisz w łóżku i pijesz ciepłą herbatkę
        , aż tu nagle dostajesz wiadomość od 
        swojego przyjaciela rabina`,
        `Rabin: "Ogólnie to smok znowu zieje ogniem, 
        bo wszyscy oddali mu slopa i kazał nowy projekt zrobić w grupach na za tydzień,
        musi stworzyć grę razem z silnikiem".`,
        `[player]: "Nie no chyba już mu do reszty odbiło, jak ja ledwo ogarniam czym jest zmienna XD"`,
        `Rabin: "No, ale powiedział, że grupa która nie zda nie zdaje całej klasy. Chcesz robić ze mną ten projekt?"`
    ],
    possibilities: [
        {
            info: 'Pewnie, nic lepszego mi nie pozostało', consequencses: {
                res: null,
                action: () => addAlly('Rabin')
            },
            nextDialog: () => {
                acceptRabin.description = acceptRabin.description.map(text => text.replaceAll('[player]', gameState.player.name))
                return acceptRabin
            },
        },
        {
            info: 'Nie dzięki, mam już drużynę',
            consequencses: {
                res: 'Rabin: Jesteś skończony w dolinie krzemowej',
                action: () => {
                    const {gameState, info} = addTasks('sojusz_2')
                    const {gameState: gameState2, info: info2} = changeAct("act2")

                    return {gameState: {...gameState, ...gameState2}, info: [info, info2].join('\n')}
                }
            },
            nextDialog: () => act2Introduction
        }
    ]
}


