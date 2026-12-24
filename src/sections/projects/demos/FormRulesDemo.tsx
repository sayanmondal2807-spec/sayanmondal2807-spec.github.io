import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState, type ReactNode } from 'react';
import { Icon } from '../../../components/ui/Icon';
import { Switch } from '../../../components/ui/Switch';
import styles from './Demos.module.css';

const reasons = ['Missing', 'Damaged', 'Wrong type'];

function RuleField({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <m.div
          className={styles.ruleField}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className={styles.ruleFieldInner}>{children}</div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/** Rules set on one side change the form on the other, with no code involved. */
export function FormRulesDemo() {
  const [askReason, setAskReason] = useState(true);
  const [askPhoto, setAskPhoto] = useState(true);
  const [answer, setAnswer] = useState<'Yes' | 'No'>('No');
  const failed = answer === 'No';

  return (
    <div className={styles.rules} role="group" aria-label="Form rules demo">
      <div className={styles.panel}>
        <p className={styles.panelTitle}>Form setup</p>
        <p className={styles.hint}>If No, ask for:</p>
        <Switch label="Reason" checked={askReason} onChange={setAskReason} />
        <Switch label="Photo" checked={askPhoto} onChange={setAskPhoto} />
      </div>

      <div className={styles.panel}>
        <p className={styles.panelTitle}>Inspection form</p>
        <fieldset>
          <legend className={styles.question}>Are the guard rails in place?</legend>
          <div className={styles.choices}>
            {(['Yes', 'No'] as const).map((option) => (
              <label key={option} className={styles.choice}>
                <input
                  type="radio"
                  name="guard-rails"
                  checked={answer === option}
                  onChange={() => setAnswer(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <RuleField show={failed && askReason}>
          <label className={styles.field}>
            Reason
            <select defaultValue={reasons[0]}>
              {reasons.map((reason) => (
                <option key={reason}>{reason}</option>
              ))}
            </select>
          </label>
        </RuleField>
        <RuleField show={failed && askPhoto}>
          <p className={styles.photo}>
            <Icon name="camera" />
            Photo needed
          </p>
        </RuleField>
      </div>
    </div>
  );
}
