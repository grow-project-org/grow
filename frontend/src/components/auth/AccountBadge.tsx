import { useState } from 'react';
import { useAuth } from '../../state/AuthContext';
import { useGarden } from '../../state/GardenContext';
import { AccountSheet } from './AccountSheet';
import styles from './AccountBadge.module.css';

/** Profile button for the top toolbar: sync status + account name. */
export const AccountBadge = () => {
  const { isSyncing } = useGarden();
  const { username } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.badge}
        aria-label={username ? `Konto: ${username}` : 'Konto'}
        onClick={() => setOpen(true)}
      >
        <span className={styles.status} aria-hidden="true">
          {isSyncing ? '⏳' : '🟢'}
        </span>
        <span className={styles.name}>{username ?? 'Konto'}</span>
      </button>
      <AccountSheet open={open} onClose={() => setOpen(false)} />
    </>
  );
};
