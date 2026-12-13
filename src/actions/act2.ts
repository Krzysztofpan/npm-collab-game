import { locations } from "../constants/locations.ts";
import { gameState } from "../interface/interface.ts";
import type { Dialog } from "../types/action.d.ts";
import { act2_bufet } from "./act2/bufet.ts";

import {  changeLocation } from "./actions.ts";

export const act2HolPossiblities: Dialog['possibilities'] =  locations['act2']
.filter(location => location !== 'hol')
.map((location) => {
    let info = ''
    switch(location) {
        case 'bufet':
            info = 'Idź do bufetu'
            break
        case 'kibel':
            info = 'Idź do kibla'
            break
        case 'palarnia':
            info = 'Idź na palarnie'
            break
        case 'sala115':
            info = 'Idź do sali 115'
            break
    }
    
    return {
        info,
        consequencses: {
            action: () => changeLocation(gameState.currentAct, location),
            res: null
        },
        nextDialog: () => act2_bufet
    }
})


export const act2Introduction: Dialog = {
    title: 'Akt 2 - Tworzenie Zespołu',
    description: [`Następuje poniedziałek przychodzisz do szkoły w poszukiwaniu osób do
projektu, postanawiasz udać się gdzieś, gdzie znajdziesz kogoś`],
   possibilities: act2HolPossiblities
}

export const act2Hol: Dialog = {
    description: [],
    possibilities: act2HolPossiblities
}



