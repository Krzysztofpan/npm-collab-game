type Locations = 'Nabrzeże' | 'Magazyn' | 'podnóże latarni' | 'Latarnia'
type Items = 'Sword'

type Action = {
    actionResult: GameState
    info: string
    title: string | null
}

type Options = Record<number, Action>

type ActionOptions = {
    description: string
    options: Options
}

type User = {
    attack: number
    equipment: []
    hp: number
}

type Task = {
    description: string
    goal: string
    isFinished: boolean
}

type GameState = {
    user: User
    location: Locations
    tasks: Task[]
    position: number
}