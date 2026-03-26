/**
 * Reusable BCMS brand identity block used in layout surfaces.
 */
const BrandBlock = ({ compact = false, subtitleClassName = 'text-sky-300' }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-11 h-11 rounded-xl shadow-lg shadow-cyan-950/50 flex items-center justify-center overflow-hidden ring-1 ring-amber-200/25 bg-slate-900/30">
        <img src="/logo-mark.svg" alt="BCMS Logo" className="w-full h-full object-cover" />
      </div>

      <div className={compact ? '' : 'hidden sm:block'}>
        <h3 className="text-slate-100 font-extrabold text-base tracking-tight leading-tight">
          Birth Certificate
        </h3>
        <p className={`text-xs font-semibold tracking-wide ${subtitleClassName}`}>
          Digital Registry Platform
        </p>
      </div>
    </div>
  );
};

export default BrandBlock;
