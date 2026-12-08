import { useEffect, useState } from 'react';
import { ACCOMMODATIONS } from '../data/mockData';
import { Accommodation, RoomType } from '../types';

const DEFAULT_ROOM_TYPES: RoomType[] = [
  { id: 'suite', slug: 'suite', label: 'Suites Boutique', sortOrder: 1 },
  { id: 'cabanas', slug: 'cabanas', label: 'Cabañas Premium', sortOrder: 2 },
  { id: 'familiar', slug: 'familiar', label: 'Refugios Familiares', sortOrder: 3 },
  { id: 'premium', slug: 'premium', label: 'Luxury Lodge & Spa', sortOrder: 4 },
];

export function useHotelCatalog() {
  const [rooms, setRooms] = useState<Accommodation[]>(ACCOMMODATIONS);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>(DEFAULT_ROOM_TYPES);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch('/api/rooms').then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch('/api/room-types').then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]).then(([roomsData, typesData]) => {
      if (cancelled) return;
      if (roomsData?.rooms?.length) {
        setRooms(roomsData.rooms);
      }
      if (typesData?.roomTypes?.length) {
        setRoomTypes(typesData.roomTypes);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { rooms, roomTypes };
}
