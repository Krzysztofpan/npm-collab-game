import { createInitialGameState } from './../gameState.ts';

import readlineSync from "readline-sync";


import type { GameState } from '../types/GameState.d.ts';
import { displayDialog, log } from '../helpers.ts';
import type { Option } from '../types/action.d.ts';

let playerName: string = readlineSync.question("Podaj nazwę gracza: ");

export const gameState: GameState = createInitialGameState(playerName)


const gameChoosenOption = (): Option => {
    let selectedOption
    if(gameState.currentDialog.possibilities.length === 1) {
      selectedOption=0
    } else {
      gameState.currentDialog.possibilities.forEach((possibility, i) => {
        log(`${i+1}: ${possibility.info}`);
      })
      const input: number = parseInt(readlineSync.question("Wybierz opcje: "));
      selectedOption=input-1
    }
   
    const choosenChoice = gameState.currentDialog.possibilities[selectedOption] 

    if(choosenChoice.consequencses?.res) {
      log(choosenChoice.consequencses.res)
    }

    return choosenChoice
}

const updatedGameAfterAction = (consequencses:  NonNullable<Option['consequencses']>) => {
    const {gameState: updatedGameState, info} = consequencses.action()
    
    for(const key of Object.keys(updatedGameState)) {
      if(Array.isArray(gameState[key])) {
        gameState[key].push(updatedGameState[key])
        gameState[key] = gameState[key].flat()
        continue 
      }
      gameState[key] = updatedGameState[key]
    }

    log(info); 
}

const startGame = () => {
  while (true && gameState.currentDialog) {

    log(gameState.currentDialog.title ?? null);
    
    displayDialog(gameState.currentDialog.description)
  
    const choosenChoice = gameChoosenOption()

    if(choosenChoice.consequencses) {
      updatedGameAfterAction(choosenChoice.consequencses)
    }

    if(choosenChoice.nextDialog) {

      gameState.currentDialog = choosenChoice.nextDialog()
  
    } else {
      break
    }

  }
}

startGame()

