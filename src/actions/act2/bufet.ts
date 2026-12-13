import { bufet_items, items } from "#constants/items.ts";
import { locations } from "#constants/locations.ts";
import { gameState } from "#interface/interface.ts";
import type { Dialog } from "#types/action.d.ts";

import { addAlly, addTasks, buyItem, changeLocation, removeItem } from "#actions/actions.ts";
import { act2Hol } from "#actions/act2.ts";


export const act2_bufet: Dialog = {
    description: [],
    possibilities: [
        {
            info: 'Porozmawiaj z mandim',
            nextDialog: () => {
                if(gameState.player.equipment.find((item) => item.name === 'bułka')) {
                    return act2_bufet_mandi_fed
                }
                if(gameState.tasks.find(task => task.id === 'mandi_pięniądze' || task.id === 'mandi_kup_bułka')) {
                    return act2_bufet_mandi_hungry
                }
                
                return act2_bufet_mandi
            }
        },
        {
            info: 'Kup coś w bufecie',
            nextDialog: () => act2_bufet_buying
        },
        {
            info: 'Wróc do holu',
            consequencses: {
                action: () => changeLocation('act2', 'hol'),
                res: null
            },
            nextDialog: () => act2Hol
        }
    ]
}


const act2_bufet_buying: Dialog = {
    description: [
        'Pani Siekiera: Co będzie dla ciebie?',
    ],
    possibilities: bufet_items.map((item) => ({
            info: `${items[item].name} (${items[item].cost.toFixed(2)} zł)`,
            consequencses: {
                action: () => buyItem(item, gameState.player),
                res: null
            },
            nextDialog: () => act2_bufet
        }))
}

const  act2_bufet_mandi: Dialog = {
    description: [
        `Player: "O, co ty tu robisz mandarynko"`, 
        `Mandi: "A, wiesz że ja żarłok jestem, przyszedłem sobie coś zjeść"`,
        `Player: "Ej, a nie chciał bys może dołączyć do mojej grupy na projekt z rkz?"`,
        `Mandi: "No jak mi kupisz bułkę to spoko"`
    ],
    possibilities: [
        {
            info: null,
            consequencses: {
                action: () => addTasks('mandi_pięniądze'),
                res: null
            },
            nextDialog: () => act2_bufet
        }
    ]
}

const act2_bufet_mandi_hungry: Dialog = {
    description: [
        `Mandi: Śpiesz się już głodnieje`
    ],
    possibilities: [
        {
            info: 'Poszukaj kasy',
            nextDialog: () => act2_bufet
        }
    ]
}

const act2_bufet_mandi_fed: Dialog = {
    description: [
        'Mandi: Masz tą bułkę, bo zaraz nie wytrzymam',
        'Player: Proszę cię mandarynko',
        'Mandi: Dzięki, teraz mogę pracować'
    ],
    possibilities: [
        {
            info: null, 
            consequencses: {
                action: () => {
                    const {gameState: upatedGameState1, info} = removeItem("bułka", gameState.player)
                    const {gameState: updatedGameState2, info: info2} = addAlly('Mandi')

                    return  {gameState: {... upatedGameState1, ...updatedGameState2}, info: [info, info2].join('\n')}
                },
                res: null
            }
        }
    ]
}

