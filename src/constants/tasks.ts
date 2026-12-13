import type { Task, TaskKeys } from "../types/GameResources.d.ts";

export const Tasks: Record<TaskKeys, Task> = {
    'sojusz_1': {
        id: 'sojusz_1',
        goal: "Znajdź 2 sojuszników",
        isCompleted: false
    },
    'sojusz_2': {
        id: 'sojusz_2',
        goal: 'Znajdź sojusznika',
        isCompleted: false
    },
    'mandi_pięniądze': {
        id: 'mandi_pięniądze',
        goal: 'Znajdź pieniądze, aby kupić mandiemu bułkę',
        isCompleted: false
    },
    'mandi_kup_bułka': {
        id: 'mandi_kup_bułka',
        goal: 'Kup bułkę w bufecie',
        isCompleted: false
    },
    'mandi_bułka': {
        id: 'mandi_bułka',
        goal: 'Podaruj bułkę mandiemu',
        isCompleted: false
    }
}