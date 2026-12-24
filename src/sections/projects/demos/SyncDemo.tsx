import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState } from 'react';
import { Icon } from '../../../components/ui/Icon';
import { Switch } from '../../../components/ui/Switch';
import { useSyncQueue } from '../../../hooks/useSyncQueue';
import styles from './SyncDemo.module.css';

function describe(waiting: number, online: boolean) {
  if (waiting === 0)
    return online ? 'Everything is synced' : 'No network. You can still file records';
  const records = waiting === 1 ? '1 record' : `${waiting} records`;
  return online ? `Sending ${records}` : `${records} saved on this device`;
}

/** A working model of saving records without a network and syncing them later. */
export function SyncDemo() {
  const [online, setOnline] = useState(true);
  const { visible, waiting, addRecord } = useSyncQueue(online);

  return (
    <div className={styles.device} role="group" aria-label="Offline sync demo">
      <div className={styles.network}>
        <Switch
          label="Network"
          stateText={online ? 'On' : 'Off'}
          checked={online}
          onChange={setOnline}
        />
      </div>

      <p className={styles.status} data-waiting={waiting > 0 || !online} role="status">
        {describe(waiting, online)}
      </p>

      <ul className={styles.records}>
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((record) => (
            <m.li
              key={record.id}
              className={styles.record}
              data-synced={record.synced}
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            >
              <span>
                {record.kind} {record.id}
              </span>
              <span className={styles.badge}>
                <Icon name={record.synced ? 'check' : 'clock'} size={16} />
                {record.synced ? 'Synced' : 'Waiting'}
              </span>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <button type="button" className={styles.add} onClick={addRecord}>
        <Icon name="plus" />
        File a record
      </button>
    </div>
  );
}
