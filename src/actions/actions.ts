import { characters } from "../constants/characters.ts"
import { items } from "../constants/items.ts"
import { locations } from "../constants/locations.ts"
import { Tasks } from "../constants/tasks.ts"
import type { Action } from "../types/action.d.ts"
import type { Act, AllyNames, Item, ItemKeys, Locations, Player, TaskKeys } from "../types/GameResources.d.ts"

export const changeAct: Action<[Act]> = (act) => {
    
    return {
        info: 'Przejście do następnego aktu gry',
        gameState: { currentAct: act }
    }
}

export const addAlly: Action<[AllyNames]> = (charcaterName) => {

    if(!characters[charcaterName]) {
        throw new Error("This character doesn't exists")
    }

    return {
        info: `Zyskano nowego sojusznika ${charcaterName}`,
        gameState: { allies: [characters[charcaterName]] }
    }
}

export const addTasks: Action<[TaskKeys]> = (taskId: TaskKeys) => {

     if(!Tasks[taskId]) {
        throw new Error("This Task doesn't exists")
    }

    return {
        info: `Dodano Zadanie: ${Tasks[taskId].goal}`,
        gameState: { tasks: [Tasks[taskId]] }
    }
}

export const changeLocation: Action<[Act, Locations[Act][number]]> = <T extends Act>(currentAct: T, location: Locations[T][number]) => {
  
    const actLocations: Locations[T][number][] = locations[currentAct]

    if(!actLocations.includes(location)) {
        throw new Error('Nie ma takiej lokacji w tym akcie')
    }

    return {
        info: `Zmieniono lokacje na ${location}`,
        gameState: {
            currentLocation: location
        }
    }
}

export const buyItem: Action<[ItemKeys, Player]> = (itemName, player) => {
    const item = items[itemName]
    if(!item) {
        throw new Error('Ten przedmiot nieistnieje')
    }

    const cashAfterBuy = player.cash - item.cost

    if(cashAfterBuy < 0) {
        return {
            info: 'Nie masz wystarczającej ilości gotówki na ten zakup',
            gameState: {}
        }
    }

    return {
        info: `Zakupiłeś ${item.name}`,
        gameState: {
            player: {...player, cash: cashAfterBuy, equipment: [...player.equipment,item]},   
        }
    }
}

export const removeItem: Action<[ItemKeys, Player]> = (itemName, player) => {
    const item = player.equipment.find(item => item.name = itemName)

    if(!item) {
        throw new Error('Nie posiadasz takiego przedmiotu')
    }

    const updatedItems = player.equipment.filter(item => item.name !== itemName)

    return {
        info: `Utracono przedmiot ${item.name}`,
        gameState: {
            player: {...player, equipment: updatedItems}, 
        }
    }
} 