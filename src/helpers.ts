
import readlineSync from "readline-sync";

export const log = (text: string | null): void => {
    if(!text) return
    console.log(`${text}\n`);
}

export function displayDialog(dialog: string[] | null): void {
    if (!dialog) return

    for (let i = 0; i < dialog.length; i++) {
        log(dialog[i]);

        if (i < dialog.length - 1) {
            readlineSync.question();
        }
    }
    readlineSync.question()
}


