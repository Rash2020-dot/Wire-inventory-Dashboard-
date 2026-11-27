import { Boxes, FileText, Layers, Package, Sheet } from 'lucide-react';
import { useInventorySheet } from './hooks/useInventorySheet';
import {
  GOOGLE_FORM_URL,
  GOOGLE_SHEET_URL,
  INVENTORY_CARDS,
} from './types/inventory';

export default function App() {
  const { stock, isLoading } = useInventorySheet(5000);

  // Calculate Totals (Samples are EXCLUDED)
  const totalLightWire = stock.lightWire + stock.rjLight + stock.owhLight;
  const totalHardWire = stock.hardWire + stock.rjHard + stock.owhHard;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800">
      {/* Header Navigation */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Boxes className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide flex items-center gap-2">
                Wire &amp; Powder Inventory Dashboard
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] rounded-full animate-pulse">
                  Live Sync On
                </span>
              </h1>
              <p className="text-xs text-slate-400">Live Stock Monitoring System</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
            >
              <FileText className="w-4 h-4" />
              Open Form
            </a>
            <a
              href={GOOGLE_SHEET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
            >
              <Sheet className="w-4 h-4" />
              Open Sheet
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Individual Items Section */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-600" />
            Current Stock Levels
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {INVENTORY_CARDS.map((card) => (
              <div
                key={card.key}
                className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full ${card.barColorClass}`}
                />
                <p className="text-xs text-slate-500 font-semibold uppercase">
                  {card.categoryLabel}
                </p>
                <h3 className="text-sm font-bold mt-1 text-slate-800">
                  {card.title}
                </h3>
                <p
                  className={`text-3xl font-black mt-3 tabular-nums ${card.valueColorClass}`}
                >
                  {isLoading ? '--' : stock[card.key].toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Grand Totals Section */}
        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-600" />
            Total Stock Summaries
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Total Light Wire */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-bold uppercase">
                  Total Light Wire
                </p>
                <p className="text-xs text-blue-500 mt-1">
                  (720mm + RJ720mm + Owh720mm)
                </p>
              </div>
              <p className="text-4xl font-black text-blue-700 tabular-nums">
                {isLoading ? '--' : totalLightWire.toLocaleString()}
              </p>
            </div>

            {/* Total Hard Wire */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-sm text-indigo-600 font-bold uppercase">
                  Total Hard Wire
                </p>
                <p className="text-xs text-indigo-500 mt-1">
                  (930mm + RJ930 + Owh930mm)
                </p>
              </div>
              <p className="text-4xl font-black text-indigo-700 tabular-nums">
                {isLoading ? '--' : totalHardWire.toLocaleString()}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
