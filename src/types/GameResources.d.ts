// Characters

export type AllyNames = 'Mandi' | 'Rabin' | 'Miki' | 'Osa'  | 'Ivanko' | 'Ryś'

export type Stats = {
    inteligence: number
    hp: number
    strength: number
}

export type Character = {
    name: AllyNames
    stats: Stats
}


// Locations

export type Act = 'act1' | 'act2' | 'act3'

export type Act1Locations = 'Dom'
export type Act2Locations = 'palarnia' | 'kibel' | 'bufet' | 'sala115' | 'hol' 

export type Locations = {
    'act1': Act1Locations[],
    'act2': Act2Locations[]
    'act3': []
}


// Player
export type ItemKeys = 'kawa' | 'bułka' | 'browar' | 'cola'

type Item = {
    name: string
    cost: number
    bonus?: Partial<Stats>
}

export type Player = {
    name: string
    equipment: Item[]
    stats: Stats
    cash: number
}

// Task
 
export type TaskKeys = 'sojusz_1' | 'sojusz_2' | 'mandi_pięniądze' | 'mandi_kup_bułka' | 'mandi_bułka' 

export type Task = {
    id: TaskKeys
    goal: string
    isCompleted: boolean
}
