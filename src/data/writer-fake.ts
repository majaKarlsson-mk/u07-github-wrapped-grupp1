import type { Writer } from "../domain/ports";

export const writeFake: Writer = {
    async write(facts) {
        return `Här är vad appen räknande fram: ${facts.join(" ")}`;
    },
}