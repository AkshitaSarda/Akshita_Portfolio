import { motion } from 'motion/react';

const CODE_FRAGMENTS = [
  'SELECT tx_id, ledger_balance FROM sbi_accounts WHERE offset != 0;',
  'if [ $? -eq 0 ]; then echo "BATCH_COMPLETE" >> sbi_ops.log; else alert_support; fi',
  'AUTOSYS: insert_job: sbi_eod_reconcile_job job_type: c machine: prod_node_01',
  'try { gateway.process(tx); } catch (DatabaseLockException e) { releaseLocks(); }',
  'grep -E "FATAL|CRITICAL" /var/log/sbi/core/app.log | awk \'{print $2, $5}\'',
  'ulimit -n 65536 && sysctl -p /etc/sysctl.conf',
  'UPDATE branch_ledgers SET status = \'POSTED\' WHERE business_date = \'2026-07-10\';',
  './verify_dr_replication.sh --source main_node --target backup_node --verbose',
  'AUTOSYS: send_event -j sbi_sod_batch -E FORCE_STARTJOB',
  'ps -ef | grep "sbi_core_server" | grep -v grep | awk \'{print $2}\' | xargs kill -9'
];

export default function BackgroundCode() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-20">
      {CODE_FRAGMENTS.map((code, index) => {
        // Distribute across the grid randomly
        const top = `${10 + (index * 8) + (Math.random() * 4)}%`;
        const left = index % 2 === 0 ? `${5 + Math.random() * 10}%` : `${65 + Math.random() * 15}%`;
        const duration = 12 + (index * 2);
        const delay = index * 1.5;

        return (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 0 }}
            animate={{
              y: [-25, 25, -25],
              opacity: [0.03, 0.45, 0.03],
            }}
            transition={{
              y: {
                duration: duration,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay: delay
              },
              opacity: {
                duration: duration,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
                delay: delay
              }
            }}
            style={{ top, left }}
            className="absolute font-mono text-xs text-neon-blue md:text-sm whitespace-nowrap bg-slate-900/45 px-3 py-1.5 rounded-md border border-white/5 shadow-inner"
          >
            <span className="text-neon-cyan/85 font-semibold">prod@sbi-support:~$</span> {code}
          </motion.div>
        );
      })}
    </div>
  );
}
