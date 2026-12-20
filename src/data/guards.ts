export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

export function errorMessage(data: unknown): string | undefined {
    return isRecord(data) && typeof data.error === "string" ? data.error : undefined;
}