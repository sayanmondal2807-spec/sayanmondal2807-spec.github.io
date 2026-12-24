import { useCallback, useEffect, useState } from 'react';

export interface SiteRecord {
  id: number;
  kind: string;
  synced: boolean;
}

// The four record types the OQSHA mobile app supports offline.
const KINDS = ['Inspection', 'Work permit', 'Safety alert', 'Attendance'];
const SYNC_DELAY = 550;
const VISIBLE = 4;

const INITIAL: SiteRecord[] = [
  { id: 2, kind: KINDS[1], synced: true },
  { id: 1, kind: KINDS[0], synced: true },
];

/** Records are always saved first, then sent oldest-first while online. */
export function useSyncQueue(online: boolean) {
  const [records, setRecords] = useState(INITIAL);

  const oldestWaiting = records.findLast((record) => !record.synced)?.id;

  useEffect(() => {
    if (!online || oldestWaiting === undefined) return;
    const timer = setTimeout(() => {
      setRecords((current) =>
        current.map((record) =>
          record.id === oldestWaiting ? { ...record, synced: true } : record,
        ),
      );
    }, SYNC_DELAY);
    return () => clearTimeout(timer);
  }, [online, oldestWaiting]);

  const addRecord = useCallback(() => {
    setRecords((current) => {
      const id = current[0].id + 1;
      return [{ id, kind: KINDS[(id - 1) % KINDS.length], synced: false }, ...current];
    });
  }, []);

  return {
    visible: records.slice(0, VISIBLE),
    waiting: records.filter((record) => !record.synced).length,
    addRecord,
  };
}
