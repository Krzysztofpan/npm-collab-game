import type { Item, ItemKeys } from "../types/GameResources.d.ts";

export const items: Record<ItemKeys, Item> = {
    'bułka': {
        name: 'bułka',
        cost: 8.50,
        bonus: {
            hp: 3
        }
    },
    'cola': {
        name: 'Coca Cola',
        cost: 8.50,
        bonus: {
            hp: 3
        }
    },
    'kawa': {
        name: 'kawa',
        cost: 8.50,
        bonus: {
            hp: 3,
            inteligence: 20
        }
    },
    'browar': {
        name: 'browar',
        cost: 0,
        bonus: {
            strength: 3
        }
    },
}


export const bufet_items: ItemKeys[] = ['bułka', 'cola', 'kawa']