export interface Address { street: string; zip: string; geo?: { lat: number; lng: number } | null }
export type Event = { kind: "login"; ip: string } | { kind: "buy"; amount: number; items: string[] };
export interface User { id: number; email: string; role: "admin" | "user"; address: Address; tags?: string[]; events: Event[] }
