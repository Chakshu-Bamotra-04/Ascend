import { motion } from 'framer-motion';
export default function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-white/50">{label}</span>
        {Icon && <Icon className="h-4 w-4 text-primary" />}
      </div>
      <div className="mt-2 heading text-2xl">{value}</div>
      {sub && <div className="mt-1 text-xs text-white/50">{sub}</div>}
    </motion.div>
  );
}
