import { useState, useEffect } from 'react'
import { Navigation } from './components/Navigation'
import { SubNavigation } from './components/SubNavigation'
import { WorkoutCard } from './components/WorkoutCard'
import { ChevronDown, Dumbbell, Flag } from 'lucide-react'
import armsIcon from './assets/biceps.png'
import bicepsActiveIcon from './assets/bicepsActive.png'
import tricepsActiveIcon from './assets/tricepsActive.png'
import forearmsActiveIcon from './assets/forearmsActive.png'
import legsIcon from './assets/leg.png'
import quadsActiveIcon from './assets/quadsActive.png'
import hamstringsActiveIcon from './assets/hamstringsActive.png'
import calvesActiveIcon from './assets/calvesActive.png'
import glutesActiveIcon from './assets/glutesActive.png'
import backIcon from './assets/back.png'
import latsActiveIcon from './assets/latsActive.png'
import trapsActiveIcon from './assets/trapsActive.png'
import lowbackActiveIcon from './assets/lowbackActive.png'
import chestIcon from './assets/chest.png'
import upperActiveIcon from './assets/upperActive.png'
import lowerActiveIcon from './assets/lowerActive.png'
import innerActiveIcon from './assets/innerActive.png'
import splitsIcon from './assets/splits.png'
import muscleGroupsIcon from './assets/muscle-group.png'
import muscleSplitsIcon from './assets/muscle-splits.png'
import { translations } from './translations'

function App() {
  const [appMode, setAppMode] = useState('body'); // 'body' | 'splits'
  const [activeTabBody, setActiveTabBody] = useState('arms');
  const [activeTabSplits, setActiveTabSplits] = useState('split1');
  const [activeSubTab, setActiveSubTab] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lang, setLang] = useState('en');

  const t = translations[lang];

  const activeTab = appMode === 'body' ? activeTabBody : activeTabSplits;
  const setActiveTab = appMode === 'body' ? setActiveTabBody : setActiveTabSplits;

  // Navigation Items Definition
  const BODY_NAV_ITEMS = [
    { id: 'arms', label: t.nav_arms, icon: armsIcon },
    { id: 'legs', label: t.nav_legs, icon: legsIcon },
    { id: 'back', label: t.nav_back, icon: backIcon },
    { id: 'chest', label: t.nav_chest, icon: chestIcon },
  ];

  const SPLITS_NAV_ITEMS = [
    { id: 'split1', label: t.nav_split1, type: 'text' },
    { id: 'split2', label: t.nav_split2, type: 'text' },
    { id: 'split3', label: t.nav_split3, type: 'text' },
    { id: 'split4', label: t.nav_split4, type: 'text' },
  ];

  const SUB_CATEGORIES = {
    arms: [
      { id: 'biceps', label: t.sub_biceps, icon: armsIcon, activeIcon: bicepsActiveIcon }, // Placeholder icon
      { id: 'triceps', label: t.sub_triceps, icon: armsIcon, activeIcon: tricepsActiveIcon },
      { id: 'forearms', label: t.sub_forearms, icon: armsIcon, activeIcon: forearmsActiveIcon },
    ],
    back: [
      { id: 'lats', label: t.sub_lats, icon: backIcon, activeIcon: latsActiveIcon },
      { id: 'traps', label: t.sub_traps, icon: backIcon, activeIcon: trapsActiveIcon },
      { id: 'lower_back', label: t.sub_lower_back, icon: backIcon, activeIcon: lowbackActiveIcon },
    ],
    chest: [
      { id: 'upper', label: t.sub_upper_chest, icon: chestIcon, activeIcon: upperActiveIcon },
      { id: 'lower', label: t.sub_lower_chest, icon: chestIcon, activeIcon: lowerActiveIcon },
      { id: 'inner', label: t.sub_inner_chest, icon: chestIcon, activeIcon: innerActiveIcon },
    ],
    legs: [
      { id: 'quads', label: t.sub_quads, icon: legsIcon, activeIcon: quadsActiveIcon },
      { id: 'hamstrings', label: t.sub_hamstrings, icon: legsIcon, activeIcon: hamstringsActiveIcon },
      { id: 'calves', label: t.sub_calves, icon: legsIcon, activeIcon: calvesActiveIcon },
      { id: 'glutes', label: t.sub_glutes, icon: legsIcon, activeIcon: glutesActiveIcon },
    ]
  };

  const currentNavItems = appMode === 'body' ? BODY_NAV_ITEMS : SPLITS_NAV_ITEMS;
  const currentSubItems = appMode === 'body' ? (SUB_CATEGORIES[activeTabBody] || []) : [];

  // Reset sub-tab when body tab changes
  useEffect(() => {
    if (appMode === 'body' && currentSubItems.length > 0) {
      setActiveSubTab(currentSubItems[0].id);
    } else {
      setActiveSubTab('');
    }
  }, [activeTabBody, appMode, lang]);

  const getTitle = () => {
    if (appMode === 'body') {
      const subItem = currentSubItems.find(item => item.id === activeSubTab);
      return subItem ? `${t[activeTabBody]} - ${subItem.label}` : t[activeTabBody];
    }
    return t[activeTab];
  }

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'sr' : 'en');
  }

  const handleModeChange = (mode) => {
    setAppMode(mode);
    setIsDrawerOpen(false);
  }

  // Generate dummy data based on tab
  const exercises = Array(4).fill(null).map((_, i) => ({
    id: i,
    title: `${t.exercise} ${i + 1}`
  }));

  return (
    <div className="min-h-screen bg-background pb-32 relative">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md px-6 py-3 border-b border-white/5 flex justify-between items-center transition-all">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
          {getTitle()}
        </h1>

        <button
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
          className={`w-9 h-9 rounded-full bg-surface border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all active:scale-95 text-text-main
            ${isDrawerOpen ? 'rotate-180 bg-white/10' : ''}`}
          aria-label="Toggle Menu"
        >
          <ChevronDown size={18} />
        </button>
      </header>

      {/* Sub Navigation */}
      {appMode === 'body' && (
        <div className="sticky top-[61px] z-5 bg-background/95 backdrop-blur-sm border-b border-white/5">
          <SubNavigation
            items={currentSubItems}
            activeItem={activeSubTab}
            onItemChange={setActiveSubTab}
          />
        </div>
      )}

      {/* Drawer Overlay */}
      <div className={`fixed top-[61px] left-0 right-0 z-30 bg-surface/95 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all duration-500 ease-in-out origin-top
          ${isDrawerOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-10 invisible pointer-events-none'}`}>
        <div className="flex justify-around items-start p-4 pb-6">

          {/* Body Mode Button */}
          <button
            onClick={() => handleModeChange('body')}
            className={`flex-1 flex flex-col items-center gap-2 group p-2 rounded-xl transition-all duration-300 min-w-0
              ${appMode === 'body' ? 'scale-110' : 'hover:opacity-80'}`}
          >
            <div className="h-10 flex items-center justify-center transition-all duration-300">
              <img
                src={muscleGroupsIcon}
                alt={t.mode_body}
                className={`w-13 h-13 object-contain transition-all duration-300
                  ${appMode === 'body'
                    ? 'invert opacity-80 grayscale'
                    : 'invert opacity-50 grayscale'}`}
              />
            </div>
            <span className={`text-[11px] font-medium transition-colors text-center
              ${appMode === 'body' ? 'text-primary opacity-100' : 'text-text-muted opacity-70'}`}>
              {t.mode_body}
            </span>
          </button>

          <button
            onClick={() => handleModeChange('splits')}
            className={`flex-1 flex flex-col items-center gap-2 group p-2 rounded-xl transition-all duration-300 min-w-0
              ${appMode === 'splits' ? 'scale-110' : 'hover:opacity-80'}`}
          >
            <div className="h-10 flex items-center justify-center transition-all duration-300">
              <img
                src={muscleSplitsIcon}
                alt={t.mode_splits}
                className={`w-13 h-13 object-contain transition-all duration-300
                  ${appMode === 'splits'
                    ? 'invert opacity-80 grayscale'
                    : 'invert opacity-50 grayscale'}`}
              />
            </div>
            <span className={`text-[11px] font-medium transition-colors text-center
              ${appMode === 'splits' ? 'text-primary opacity-100' : 'text-text-muted opacity-70'}`}>
              {t.mode_splits}
            </span>
          </button>

          <button
            onClick={toggleLanguage}
            className="flex-1 flex flex-col items-center gap-2 group p-2 hover:opacity-80 transition-all min-w-0"
          >
            <div className="h-10 flex items-center justify-center text-2xl transition-all">
              {lang === 'en' ? '🇺🇸' : '🇷🇸'}
            </div>
            <span className="text-[11px] font-medium text-text-muted opacity-70 text-center">
              {t.mode_lang}
            </span>
          </button>

        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 py-6 space-y-4">
        {exercises.map((ex) => (
          <WorkoutCard
            key={ex.id}
            title={ex.title}
            videoPlaceholderText={t.videoPlaceholder}
          />
        ))}
      </main>

      {/* Navigation */}
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        items={currentNavItems}
      />
    </div>
  )
}

export default App
