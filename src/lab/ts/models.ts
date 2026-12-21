// Objects & interfaces: object types, optional and readonly properties.

export interface Instructor {
  readonly id: number;      // cannot be reassigned after creation
  name: string;
  specialty: string;
  bio?: string;             // optional property
}

export interface DanceClass {
  readonly id: string;
  title: string;
  instructor: Instructor;
  capacity: number;
  enrolled: number;
  room?: string;
}

// Inline object type (no interface needed for one-off shapes)
export function formatSlot(slot: { day: string; time: string }): string {
  return `${slot.day} at ${slot.time}`;
}

// Interfaces can extend other interfaces
export interface WorkshopClass extends DanceClass {
  guestArtist: string;
}

export function seatsLeft(c: DanceClass): number {
  return c.capacity - c.enrolled;
}

export function modelsDemo(): Array<[string, string]> {
  const asha: Instructor = { id: 1, name: 'Asha Rao', specialty: 'Kathak' };
  const kathak: DanceClass = { id: 'kathak', title: 'Kathak', instructor: asha, capacity: 20, enrolled: 14 };
  const jam: WorkshopClass = { ...kathak, id: 'jam', title: 'Freestyle Jam', guestArtist: 'DJ Nova', room: 'Studio B' };
  // asha.id = 2;   // ❌ Error: Cannot assign to 'id' because it is a read-only property
  // const bad: DanceClass = { id: 'x' };   // ❌ Error: missing title, instructor, capacity…
  return [
    ['Instructor (bio is optional)', JSON.stringify(asha)],
    ['seatsLeft(kathak)', `${seatsLeft(kathak)} of ${kathak.capacity}`],
    ['room?: string → kathak.room', String(kathak.room)],
    ['WorkshopClass extends DanceClass', `${jam.title} with ${jam.guestArtist} in ${jam.room}`],
    ['formatSlot({...})', formatSlot({ day: 'Saturday', time: '10 AM' })],
  ];
}
