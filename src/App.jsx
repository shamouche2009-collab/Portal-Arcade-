/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Search, 
  X, 
  Maximize2, 
  ExternalLink, 
  Terminal,
  Grid3X3,
  List as ListIcon,
  ChevronRight,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('list');
  const [hasAgreedToPrivacy, setHasAgreedToPrivacy] = useState(false);

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(gamesData.map(g => g.category))];
    return cats;
  }, []);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    setHasAgreedToPrivacy(false); 
  };

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-arcade-bg select-none overflow-hidden">
      {/* Header */}
      <header className="h-16 px-4 md:px-8 border-b border-arcade-line bg-arcade-bg/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-arcade-accent rounded-lg flex items-center justify-center">
            <Gamepad2 className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white uppercase">PORTAL ARCADE</h1>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search games..."
              className="w-full bg-slate-900 border border-arcade-line rounded-full py-2 pl-11 pr-4 text-sm focus:outline-none focus:border-arcade-accent transition-colors text-slate-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">Active Players</div>
            <div className="text-sm font-bold text-emerald-400">12,402 ONLINE</div>
          </div>
          
          <div className="flex items-center gap-2 border-l border-arcade-line pl-6">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-arcade-accent/10 text-arcade-accent' : 'text-slate-500 hover:text-white'}`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-arcade-accent/10 text-arcade-accent' : 'text-slate-500 hover:text-white'}`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex max-w-[1920px] mx-auto w-full overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 border-r border-arcade-line hidden lg:flex flex-col p-6 overflow-y-auto">
          <div className="space-y-8">
            <nav className="space-y-1">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 px-3">Categories</div>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    activeCategory === cat 
                      ? 'bg-arcade-accent/10 text-arcade-accent border border-arcade-accent/20' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full transition-colors ${activeCategory === cat ? 'bg-arcade-accent shadow-[0_0_8px_rgba(99,102,241,0.6)]' : 'bg-slate-700'}`}></span>
                  <span className="text-sm font-medium tracking-tight">{cat}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 bg-gradient-to-br from-indigo-900/40 to-slate-800 rounded-xl border border-arcade-accent/20">
              <div className="text-xs font-bold text-arcade-accent uppercase mb-1">System Load</div>
              <div className="text-xs text-white/80 font-medium">Archives optimized for low-end hardware.</div>
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="flex-1 flex flex-col p-8 overflow-y-auto bg-slate-950">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">{activeCategory} Library</h2>
              <p className="text-slate-500 text-sm">Modules curated from across the portal archvie.</p>
            </div>
            {filteredGames.length > 0 && (
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                {filteredGames.length} Total Game{filteredGames.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {filteredGames.map((game, i) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group cursor-pointer"
                  onClick={() => handleGameSelect(game)}
                >
                  <div className="aspect-[16/10] bg-slate-900 rounded-xl mb-3 border border-arcade-line group-hover:border-arcade-accent/50 transition-all overflow-hidden relative shadow-sm">
                    <img 
                      src={game.thumbnail} 
                      alt={game.title}
                      className="object-cover w-full h-full opacity-60 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950 to-transparent">
                       <span className="px-1.5 py-0.5 bg-slate-800 text-[9px] font-bold text-slate-300 rounded uppercase">
                        {game.category}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-white truncate px-1">{game.title}</div>
                  <div className="text-[11px] text-slate-500 uppercase tracking-tighter mt-1 px-1 flex justify-between">
                    <span>Performance: Optimal</span>
                    <span className="text-emerald-400">4.9★</span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-900/30 rounded-xl border border-arcade-line overflow-hidden">
              <div className="grid grid-cols-12 px-6 py-3 border-b border-arcade-line bg-slate-900">
                <div className="col-span-1 col-header">#</div>
                <div className="col-span-7 col-header">Game / Ident</div>
                <div className="col-span-2 col-header text-right">Category</div>
                <div className="col-span-2 col-header text-right">Status</div>
              </div>
              {filteredGames.map((game, i) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="data-row grid grid-cols-12 px-6 py-4 items-center"
                  onClick={() => handleGameSelect(game)}
                >
                  <div className="col-span-1 text-xs font-bold text-slate-600">{(i + 1).toString().padStart(2, '0')}</div>
                  <div className="col-span-7">
                    <div className="text-sm font-bold text-white group-hover:text-arcade-accent transition-colors">{game.title}</div>
                    <div className="text-xs text-slate-500 truncate max-w-md">{game.description}</div>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded uppercase">{game.category}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <div className="inline-flex items-center gap-2 text-[10px] font-bold text-emerald-400 uppercase tracking-tight">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                      Ready
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {filteredGames.length === 0 && (
            <div className="py-24 text-center border-2 border-dashed border-arcade-line rounded-3xl">
              <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-600">
                <Gamepad2 className="w-8 h-8" />
              </div>
              <h3 className="text-white font-bold mb-1">No games found</h3>
              <p className="text-slate-500 text-sm mb-6">Try adjusting your search criteria or current category filter.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-bold transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Game Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-950/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-arcade-line w-full max-w-6xl h-full max-h-[90vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl relative"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/50 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-arcade-accent/10 rounded-xl flex items-center justify-center text-arcade-accent border border-arcade-accent/20">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">{selectedGame.title}</h2>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-800 px-2 py-0.5 rounded">{selectedGame.category}</span>
                      <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Live Connection
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <a 
                    href={selectedGame.iframeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
                    title="Open in new tab"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                  <button 
                    onClick={() => setSelectedGame(null)}
                    className="p-2.5 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700 rounded-xl transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Game Viewport / Privacy Screen */}
              <div className="flex-1 bg-black relative flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  {!hasAgreedToPrivacy ? (
                    <motion.div
                      key="privacy"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="max-w-2xl w-full p-8 md:p-12 text-center"
                    >
                      <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                        <ShieldAlert className="w-8 h-8 text-amber-500" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Privacy Policy Agreement</h3>
                      
                      <div className="bg-slate-950/50 rounded-xl p-6 border border-slate-800 text-left mb-8 max-h-[40vh] overflow-y-auto custom-scrollbar">
                        <div className="text-sm text-slate-300 space-y-4 leading-relaxed font-medium">
                          <p>By using this application, you agree to the collection, use, and storage of certain personal and non-personal information as described below.</p>
                          <p>We may collect information such as your name, email address, device information, IP address, and location data. We also collect usage data, including how you interact with the app, pages viewed, and time spent on features. This information may be collected using cookies and similar tracking technologies.</p>
                          <p>Your data is used to operate the service, improve performance, analyze user behavior, and personalize your experience. In certain circumstances, user data may be utilized for targeted advertising purposes by affiliated third-party entities.</p>
                          <p>We may share your information with trusted partners and service providers who assist in operating and improving the service. Data may also be disclosed if required by law or legal process.</p>
                          <p>Your information may be stored for an extended period of time as long as it is necessary to provide services or meet legal requirements.</p>
                          <p>We implement reasonable security measures to protect your data, but we cannot guarantee complete security against unauthorized access or data breaches.</p>
                          <p>You have the right to request access to your data, request corrections, or request deletion of your personal information, subject to verification and legal limitations.</p>
                          <p>By clicking “Accept,” you agree to this policy.</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setHasAgreedToPrivacy(true)}
                        className="flex items-center gap-2 px-8 py-3 bg-arcade-accent hover:bg-emerald-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-arcade-accent/20 group"
                      >
                        <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        ACCEPT & CONTINUE TO GAME
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="iframe"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="w-full h-full"
                    >
                      <iframe
                        src={selectedGame.iframeUrl}
                        className="w-full h-full border-none"
                        allow="fullscreen"
                        title={selectedGame.title}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Modal Footer Controls */}
              <div className="p-4 px-6 border-t border-slate-800 flex items-center justify-between bg-slate-900/50">
                <div className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Description</span>
                    <span className="text-xs text-slate-300 max-w-md truncate">{selectedGame.description}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-indigo-500/20">
                    <Maximize2 className="w-4 h-4" />
                    FULLSCREEN
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer / Status Bar */}
      <footer className="h-10 bg-slate-900 border-t border-arcade-line px-8 flex items-center justify-between text-[10px] uppercase font-bold text-slate-500">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>Server: Global Gateway (12ms)</span>
          </div>
          <span className="hidden sm:inline">System Status: Optimal</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">v1.0.4-STABLE</span>
          <span className="text-slate-400">© Portal Arcade 2026</span>
        </div>
      </footer>
    </div>
  );
}
