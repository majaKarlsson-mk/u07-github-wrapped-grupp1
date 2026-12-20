import type { Writer } from "../domain/ports";
import { errorMessage, isRecord } from "./guards";

export const writerLive: Writer = {
    async write(facts: string[]) {
        if (facts.length === 0) throw new Error("Det finns inga fakta att skriva om.");
        const response = await fetch("/api/summary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ facts }),
        });

        const data: unknown = await response.json().catch(() => null);
        if(response.ok && isRecord(data) && typeof data.text === "string") {
            return data.text;
        };
        throw new Error(errorMessage(data) ?? `Skribenten svarade ${response.status}.`);
    }
}