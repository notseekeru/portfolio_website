const DATE_ONLY = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;

export function toUtcDate(value: string): Date {
    const match = DATE_ONLY.exec(value);
    if (!match) return new Date(value);
    return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
}
