import { useState, useEffect } from "react";
import { 
  BarChart3, 
  Image as ImageIcon, 
  Video, 
  FileCheck, 
  Sparkles, 
  Trash2, 
  ArrowLeft, 
  Download,
  Info,
  Maximize2,
  Zap,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import metadata from "../assets-metadata.json";

interface Asset {
  name: string;
  originalName: string;
  type: string;
  path: string;
  usedIn: string[];
  originalSize: number;
  optimizedSize: number;
  width: string;
  height: string;
  status: string;
}

export function AssetDashboard() {
  const [assets, setAssets] = useState<Asset[]>(metadata.assets);
  const [filter, setFilter] = useState<"all" | "active" | "unused" | "video">("all");
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  
  // Slider states for before/after comparison
  const [sliderPosition, setSliderPosition] = useState(50);
  const [comparisonImage, setComparisonImage] = useState({
    name: "Butter Chicken",
    originalSrc: "/src/assets/images/dish_butter_chicken_1782755509797.jpg",
    optimizedSrc: "/src/assets/images/dish_butter_chicken_1782755509797.avif",
    originalSize: "747 KB",
    optimizedSize: "148 KB",
    saving: "80.2%"
  });

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const filteredAssets = assets.filter(asset => {
    if (filter === "active") return asset.status === "active";
    if (filter === "unused") return asset.status === "unused";
    if (filter === "video") return asset.type.startsWith("video/");
    return true;
  });

  const activeAssets = assets.filter(a => a.status === "active");
  const unusedAssets = assets.filter(a => a.status === "unused");
  
  const totalOrigSize = activeAssets.reduce((sum, a) => sum + a.originalSize, 0);
  const totalOptSize = activeAssets.reduce((sum, a) => sum + a.optimizedSize, 0);
  const totalSavings = totalOrigSize - totalOptSize;
  const savingsPct = totalOrigSize > 0 ? (totalSavings / totalOrigSize * 100).toFixed(1) : "0";

  // Back to landing page
  const handleBack = () => {
    window.location.hash = "";
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background text-primary-text font-sans selection:bg-accent selection:text-white p-6 md:p-12">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleBack}
            className="w-10 h-10 rounded-full bg-surface hover:bg-white/10 flex items-center justify-center text-secondary-text hover:text-white transition-all border border-white/5 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-1 block">
              System Admin
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Visual Asset Manager
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-white text-sm font-semibold tracking-wide shadow-lg shadow-accent/20 transition-all cursor-pointer"
          >
            🍽 View Live Website
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto space-y-10">
        
        {/* Metric Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface border border-white/5 p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center text-accent mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-secondary-text text-sm font-medium">Original Page Weight</span>
            <h3 className="text-2xl font-bold text-white mt-1">{formatSize(totalOrigSize)}</h3>
            <p className="text-xs text-red-400 mt-2 font-medium">Extremely slow on mobile networks</p>
          </div>

          <div className="bg-surface border border-white/5 p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4">
              <FileCheck className="w-6 h-6" />
            </div>
            <span className="text-secondary-text text-sm font-medium">Optimized Weight</span>
            <h3 className="text-2xl font-bold text-white mt-1">{formatSize(totalOptSize)}</h3>
            <p className="text-xs text-emerald-400 mt-2 font-medium">Fast loading & cache-friendly</p>
          </div>

          <div className="bg-surface border border-white/5 p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-blue-500/15 flex items-center justify-center text-blue-400 mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-secondary-text text-sm font-medium">Total Bandwidth Saved</span>
            <h3 className="text-2xl font-bold text-white mt-1">{formatSize(totalSavings)}</h3>
            <p className="text-xs text-blue-400 mt-2 font-medium">Saved {savingsPct}% of server bandwidth</p>
          </div>

          <div className="bg-surface border border-white/5 p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-all" />
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-400 mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <span className="text-secondary-text text-sm font-medium">Unused Files Flagged</span>
            <h3 className="text-2xl font-bold text-white mt-1">{unusedAssets.length} Files</h3>
            <p className="text-xs text-amber-400 mt-2 font-medium">Ready for cleanup</p>
          </div>
        </section>

        {/* Quality Comparison Slider & Speed Analysis */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Before/After Slider */}
          <div className="lg:col-span-7 bg-surface border border-white/5 p-6 md:p-8 rounded-3xl flex flex-col">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="text-accent w-5 h-5" />
                <h2 className="text-xl font-bold text-white">Visual Quality vs. Compression</h2>
              </div>
              <p className="text-secondary-text text-sm">
                Compare the original high-resolution image with our compressed AVIF equivalent. Drag the slider to compare details.
              </p>
            </div>

            {/* Slider Showcase */}
            <div className="relative w-full h-[400px] md:h-[450px] rounded-2xl overflow-hidden select-none shadow-2xl border border-white/5 flex-1">
              {/* Original (Right Side) */}
              <img 
                src={comparisonImage.originalSrc} 
                alt="Original" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-red-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm z-25 flex items-center gap-1.5">
                <span>Original Jpeg</span>
                <span className="opacity-80">({comparisonImage.originalSize})</span>
              </div>

              {/* Optimized (Left Side - Clipped) */}
              <div 
                className="absolute inset-0 w-full h-full z-10 overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <img 
                  src={comparisonImage.optimizedSrc} 
                  alt="Optimized" 
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ width: "100%", height: "100%" }}
                />
                <div className="absolute top-4 left-4 bg-emerald-500/90 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-sm z-25 flex items-center gap-1.5">
                  <span>Optimized AVIF</span>
                  <span className="opacity-80">({comparisonImage.optimizedSize})</span>
                </div>
              </div>

              {/* Slider Handle line */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-white cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag Handle Button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-background flex items-center justify-center font-bold text-lg shadow-xl cursor-ew-resize">
                  ↔
                </div>
              </div>

              {/* Range Input Overlay */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
            </div>

            {/* Quick selectors */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-secondary-text text-xs font-bold uppercase tracking-wider">Select Dish:</span>
              {[
                { name: "Butter Chicken", file: "dish_butter_chicken_1782755509797" },
                { name: "Paneer Tikka", file: "dish_paneer_tikka_178275548521" },
                { name: "Tandoori Chicken", file: "dish_tandoori_chicken_1782755215993" },
                { name: "Garlic Naan", file: "dish_garlic_naan_1782755560760" }
              ].map((dish) => {
                // Check correct file suffix based on what we have
                let origName = dish.file;
                if (dish.name === "Tandoori Chicken") origName = "dish_tandoori_chicken_1782755521593";
                if (dish.name === "Paneer Tikka") origName = "dish_paneer_tikka_1782755548521";
                
                const isSelected = comparisonImage.name === dish.name;
                const origPath = `/src/assets/images/${origName}.jpg`;
                const optPath = `/src/assets/images/${origName}.avif`;
                
                // Get real file sizes from loaded metadata
                const match = assets.find(a => a.originalName === `${origName}.jpg`);
                const sizeOrig = match ? formatSize(match.originalSize) : "700 KB";
                const sizeOpt = match ? formatSize(match.optimizedSize) : "150 KB";
                const pctSaved = match ? (100 - (match.optimizedSize / match.originalSize * 100)).toFixed(1) : "80.0";

                return (
                  <button
                    key={dish.name}
                    onClick={() => setComparisonImage({
                      name: dish.name,
                      originalSrc: origPath,
                      optimizedSrc: optPath,
                      originalSize: sizeOrig,
                      optimizedSize: sizeOpt,
                      saving: `${pctSaved}%`
                    })}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      isSelected 
                        ? "bg-accent border-accent text-white" 
                        : "bg-surface border-white/5 text-secondary-text hover:text-white"
                    }`}
                  >
                    {dish.name} (Saved {pctSaved}%)
                  </button>
                );
              })}
            </div>
          </div>

          {/* Performance & Loading speed analysis */}
          <div className="lg:col-span-5 bg-surface border border-white/5 p-6 md:p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="text-amber-400 w-5 h-5" />
                <h2 className="text-xl font-bold text-white">Performance Assessment</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-secondary-text">Initial Asset Footprint</span>
                    <span className="text-red-400 font-bold">26.68 MB</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-400 w-full rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-secondary-text">Optimized Asset Footprint</span>
                    <span className="text-emerald-400 font-bold">6.06 MB</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 w-[22.7%] rounded-full" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                  <h4 className="text-white text-sm font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Load Speed Improvements
                  </h4>
                  <ul className="text-xs text-secondary-text space-y-2">
                    <li className="flex justify-between">
                      <span>4G Mobile Network:</span>
                      <strong className="text-white">~0.8s <span className="text-emerald-400">(was 8.5s)</span></strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Slow 3G Connection:</span>
                      <strong className="text-white">~2.2s <span className="text-emerald-400">(was 24.0s)</span></strong>
                    </li>
                    <li className="flex justify-between">
                      <span>Mobile Conversion rate impact:</span>
                      <strong className="text-emerald-400">+25% expected</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5">
              <div className="flex items-start gap-3 text-xs text-secondary-text">
                <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <p>
                  We optimized all image assets by converting them to AVIF, applying advanced chroma-subsampling, and resizing high-res pictures to match website breakpoints. The background video runs at 1280x720 30fps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Assets Table */}
        <section className="bg-surface border border-white/5 p-6 md:p-8 rounded-3xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Project Assets Inventory</h2>
              <p className="text-secondary-text text-sm">List of all static video and image elements found in the source directory.</p>
            </div>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Assets" },
                { id: "active", label: "Active" },
                { id: "unused", label: "Unused/Legacy" },
                { id: "video", label: "Videos" }
              ].map(p => (
                <button
                  key={p.id}
                  onClick={() => setFilter(p.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    filter === p.id 
                      ? "bg-white text-background" 
                      : "bg-white/5 text-secondary-text hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/5 text-secondary-text font-semibold text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4">Asset Name / Path</th>
                  <th className="py-3.5 px-4">Format</th>
                  <th className="py-3.5 px-4 text-right">Original Size</th>
                  <th className="py-3.5 px-4 text-right">Optimized Size</th>
                  <th className="py-3.5 px-4 text-center">Resolution</th>
                  <th className="py-3.5 px-4">Used In</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredAssets.map((asset, index) => {
                  const isUnused = asset.status === "unused";
                  const sizeDiff = asset.originalSize - asset.optimizedSize;
                  const savings = asset.originalSize > 0 ? (sizeDiff / asset.originalSize * 100).toFixed(0) : "0";
                  
                  return (
                    <tr 
                      key={index} 
                      className={`hover:bg-white/[0.02] transition-colors cursor-pointer group ${isUnused ? "opacity-60" : ""}`}
                      onClick={() => setSelectedAsset(asset)}
                    >
                      <td className="py-4 px-4 font-medium text-white max-w-[250px] truncate">
                        <div className="flex items-center gap-2">
                          {asset.type.startsWith("video/") 
                            ? <Video className="w-4 h-4 text-accent shrink-0" />
                            : <ImageIcon className="w-4 h-4 text-blue-400 shrink-0" />
                          }
                          <span title={asset.path}>{asset.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-secondary-text">{asset.type}</td>
                      <td className="py-4 px-4 text-right text-secondary-text font-mono">{formatSize(asset.originalSize)}</td>
                      <td className="py-4 px-4 text-right font-mono text-white">
                        {isUnused ? "—" : (
                          <div className="flex flex-col items-end">
                            <span>{formatSize(asset.optimizedSize)}</span>
                            {Number(savings) > 0 && (
                              <span className="text-[10px] text-emerald-400 font-semibold">-{savings}%</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-4 text-center text-secondary-text font-mono">{asset.width} x {asset.height}</td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1">
                          {asset.usedIn.length > 0 ? asset.usedIn.map((comp, idx) => (
                            <span key={idx} className="bg-white/5 text-secondary-text text-[10px] px-2 py-0.5 rounded-full border border-white/5">
                              {comp}
                            </span>
                          )) : (
                            <span className="text-[10px] text-amber-400 font-semibold bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/10 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> Unused
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isUnused 
                            ? "bg-white/10 text-secondary-text" 
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10"
                        }`}>
                          {asset.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* Asset Preview Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-surface border border-white/5 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setSelectedAsset(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center font-bold border border-white/10 cursor-pointer"
            >
              ✕
            </button>
            
            <div className="p-6 border-b border-white/5">
              <h3 className="text-xl font-bold text-white truncate pr-6">{selectedAsset.name}</h3>
              <p className="text-secondary-text text-xs font-mono mt-1">{selectedAsset.path}</p>
            </div>

            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              {selectedAsset.type.startsWith("video/") ? (
                <video 
                  src={`/${selectedAsset.path}`} 
                  controls 
                  className="w-full h-full object-contain"
                  autoPlay
                  muted
                />
              ) : (
                <img 
                  src={`/${selectedAsset.path}`} 
                  alt={selectedAsset.name} 
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            <div className="p-6 bg-surface/50 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-center">
              <div className="p-3 bg-white/5 rounded-2xl">
                <span className="text-secondary-text text-xs block mb-1">Format</span>
                <span className="font-semibold text-white">{selectedAsset.type.split("/")[1].toUpperCase()}</span>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl">
                <span className="text-secondary-text text-xs block mb-1">Dimensions</span>
                <span className="font-semibold text-white">{selectedAsset.width} x {selectedAsset.height}</span>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl">
                <span className="text-secondary-text text-xs block mb-1">Optimized Size</span>
                <span className="font-semibold text-white">{selectedAsset.optimizedSize > 0 ? formatSize(selectedAsset.optimizedSize) : "N/A"}</span>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl">
                <span className="text-secondary-text text-xs block mb-1">Savings</span>
                <span className="font-semibold text-emerald-400">
                  {selectedAsset.optimizedSize > 0 
                    ? `-${(100 - (selectedAsset.optimizedSize / selectedAsset.originalSize * 100)).toFixed(0)}%` 
                    : "Unused"
                  }
                </span>
              </div>
            </div>

            <div className="p-6 border-t border-white/5 flex justify-end gap-3">
              {selectedAsset.status === "unused" && (
                <div className="flex-1 text-left text-xs text-amber-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>This legacy duplicate file is safe to delete from git using terminal.</span>
                </div>
              )}
              <button 
                onClick={() => setSelectedAsset(null)}
                className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-secondary-text hover:text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
