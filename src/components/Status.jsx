import { CheckCircle2 } from 'lucide-react';

const Status = () => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
      <CheckCircle2 className="w-4 h-4" />
      <span>All systems operational</span>
    </div>
  );
};

export default Status;
