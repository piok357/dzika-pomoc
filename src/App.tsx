import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Info, 
  Search, 
  ChevronRight, 
  ArrowLeft, 
  Navigation,
  Globe,
  Menu,
  X,
  Bird,
  AlertTriangle,
  Stethoscope
} from 'lucide-react';
import { cn } from './lib/utils';
import { INITIAL_GUIDES, INITIAL_ORGANIZATIONS, VOIVODESHIPS, type Guide, type Organization } from './data';

type View = 'home' | 'guides' | 'guide-detail' | 'nearest' | 'directory';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVoivodeship, setSelectedVoivodeship] = useState<string>('Wszystkie');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Request location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const nearestOrganizations = useMemo(() => {
    if (!userLocation) return [];
    return [...INITIAL_ORGANIZATIONS]
      .map(org => ({
        ...org,
        distance: calculateDistance(userLocation.lat, userLocation.lng, org.lat, org.lng)
      }))
      .sort((a, b) => a.distance - b.distance);
  }, [userLocation]);

  const filteredOrganizations = useMemo(() => {
    return INITIAL_ORGANIZATIONS.filter(org => {
      const matchesSearch = org.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           org.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVoivodeship = selectedVoivodeship === 'Wszystkie' || org.voivodeship === selectedVoivodeship;
      return matchesSearch && matchesVoivodeship;
    });
  }, [searchQuery, selectedVoivodeship]);

  const navigateTo = (view: View, guide?: Guide) => {
    if (guide) setSelectedGuide(guide);
    setCurrentView(view);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const getGuideImage = (id: string) => {
    const images: Record<string, string> = {
      'bird-window': 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
      'road-accident': 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&q=80&w=800',
      'fledgling': 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800',
      'hedgehog': 'https://images.unsplash.com/photo-1580634942400-932360567f8c?auto=format&fit=crop&q=80&w=800',
      'bat': 'https://images.unsplash.com/photo-1621506289937-98e2df000d94?auto=format&fit=crop&q=80&w=800',
      'hare': 'https://images.unsplash.com/photo-1559190394-df5a28aab5c5?auto=format&fit=crop&q=80&w=800',
      'fawn': 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800',
      'deer-city': 'https://images.unsplash.com/photo-1590420485404-f86d22b8ab18?auto=format&fit=crop&q=80&w=800'
    };
    return images[id] || 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&q=80&w=800';
  };

  const renderHome = () => (
    <div className="space-y-8 pb-20">
      <section className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
        <img 
          src="https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&q=80&w=1000" 
          alt="Wild animal" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Dzika Pomoc</h1>
          <p className="text-gray-200 text-sm">Twój przewodnik w ratowaniu dzikich zwierząt w Polsce.</p>
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        <button 
          onClick={() => navigateTo('guides')}
          className="bg-emerald-50 p-4 rounded-3xl flex flex-col items-center justify-center text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-100 group"
        >
          <div className="bg-emerald-500 p-2.5 rounded-2xl mb-2 text-white group-hover:scale-110 transition-transform">
            <AlertTriangle size={20} />
          </div>
          <span className="font-bold text-[10px] uppercase tracking-tight">Instrukcje</span>
        </button>
        <button 
          onClick={() => navigateTo('nearest')}
          className="bg-blue-50 p-4 rounded-3xl flex flex-col items-center justify-center text-blue-700 hover:bg-blue-100 transition-colors border border-blue-100 group"
        >
          <div className="bg-blue-500 p-2.5 rounded-2xl mb-2 text-white group-hover:scale-110 transition-transform">
            <MapPin size={20} />
          </div>
          <span className="font-bold text-[10px] uppercase tracking-tight">Mapa</span>
        </button>
        <button 
          onClick={() => navigateTo('directory')}
          className="bg-purple-50 p-4 rounded-3xl flex flex-col items-center justify-center text-purple-700 hover:bg-purple-100 transition-colors border border-purple-100 group"
        >
          <div className="bg-purple-500 p-2.5 rounded-2xl mb-2 text-white group-hover:scale-110 transition-transform">
            <Search size={20} />
          </div>
          <span className="font-bold text-[10px] uppercase tracking-tight">Baza</span>
        </button>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Częste przypadki</h2>
          <button onClick={() => navigateTo('guides')} className="text-emerald-600 text-sm font-medium flex items-center">
            Zobacz wszystkie <ChevronRight size={16} />
          </button>
        </div>
        <div className="space-y-3">
          {INITIAL_GUIDES.slice(0, 3).map(guide => (
            <button 
              key={guide.id}
              onClick={() => navigateTo('guide-detail', guide)}
              className="w-full flex items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left group"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden mr-4 flex-shrink-0">
                <img 
                  src={getGuideImage(guide.id)} 
                  alt={guide.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 text-sm">{guide.title}</h3>
                <p className="text-[10px] text-gray-500 line-clamp-1">{guide.description}</p>
              </div>
              <ChevronRight size={20} className="text-gray-300 group-hover:text-emerald-500 transition-colors" />
            </button>
          ))}
        </div>
      </section>

      <section className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
        <div className="flex items-start gap-4">
          <div className="bg-orange-500 p-2 rounded-lg text-white">
            <Phone size={20} />
          </div>
          <div>
            <h3 className="font-bold text-orange-900 mb-1">Numer Alarmowy 112</h3>
            <p className="text-sm text-orange-800 opacity-80">
              W przypadku dużych zwierząt na drodze lub zagrożenia życia, zawsze dzwoń pod 112.
            </p>
            <a href="tel:112" className="inline-block mt-3 bg-orange-500 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg shadow-orange-200">
              Zadzwoń teraz
            </a>
          </div>
        </div>
      </section>
    </div>
  );

  const renderGuides = () => (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <button onClick={() => navigateTo('home')} className="p-2 bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Instrukcje Pomocy</h1>
      </div>
      <div className="grid gap-4">
        {INITIAL_GUIDES.map(guide => (
          <button 
            key={guide.id}
            onClick={() => navigateTo('guide-detail', guide)}
            className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden text-left group"
          >
            <div className="h-40 relative">
              <img 
                src={getGuideImage(guide.id)} 
                alt={guide.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <h3 className="absolute bottom-4 left-4 text-xl font-bold text-white">{guide.title}</h3>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm">{guide.description}</p>
              <div className="mt-4 flex items-center text-emerald-600 font-semibold text-sm">
                Czytaj instrukcję <ChevronRight size={16} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderGuideDetail = () => {
    if (!selectedGuide) return null;
    return (
      <div className="space-y-6 pb-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigateTo('guides')} className="p-2 bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold truncate">{selectedGuide.title}</h1>
        </div>
        
        <div className="rounded-3xl overflow-hidden h-56 shadow-lg">
          <img 
            src={getGuideImage(selectedGuide.id)} 
            alt={selectedGuide.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <h2 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
            <Info size={20} /> Krok po kroku
          </h2>
          <div className="space-y-6">
            {selectedGuide.steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-emerald-900 leading-relaxed text-sm">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
          <h3 className="font-bold mb-2">Potrzebujesz fachowej pomocy?</h3>
          <p className="text-sm text-gray-600 mb-4">Jeśli stan zwierzęcia się nie poprawia, skontaktuj się z najbliższym ośrodkiem.</p>
          <button 
            onClick={() => navigateTo('nearest')}
            className="w-full bg-emerald-600 text-white py-3 rounded-2xl font-bold shadow-lg shadow-emerald-100 flex items-center justify-center gap-2"
          >
            <MapPin size={18} /> Znajdź najbliższy ośrodek
          </button>
        </div>
      </div>
    );
  };

  const renderNearest = () => (
    <div className="space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <button onClick={() => navigateTo('home')} className="p-2 bg-gray-100 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold">Najbliższa Pomoc</h1>
      </div>

      {!userLocation && (
        <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 text-center">
          <MapPin size={48} className="mx-auto text-blue-500 mb-4 animate-bounce" />
          <h3 className="font-bold text-blue-900 mb-2">Udostępnij lokalizację</h3>
          <p className="text-sm text-blue-800 opacity-80 mb-4">
            Aby znaleźć najbliższy ośrodek, potrzebujemy Twojej lokalizacji.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-500 text-white px-6 py-2 rounded-xl font-bold"
          >
            Odśwież
          </button>
        </div>
      )}

      <div className="space-y-4">
        {(userLocation ? nearestOrganizations : INITIAL_ORGANIZATIONS.slice(0, 3)).map((org, index) => (
          <div 
            key={index}
            className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-4"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{org.name}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <MapPin size={14} /> {org.city}, {org.voivodeship}
                </p>
              </div>
              {'distance' in org && (
                <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                  {(org as any).distance.toFixed(1)} km
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a 
                href={`tel:${org.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 bg-gray-50 text-gray-700 py-3 rounded-2xl font-semibold text-sm border border-gray-100"
              >
                <Phone size={16} /> Zadzwoń
              </a>
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(org.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-2xl font-semibold text-sm shadow-lg shadow-emerald-100"
              >
                <Navigation size={16} /> Trasa
              </a>
            </div>
            
            <div className="pt-2 flex items-center justify-between text-[10px] text-gray-400">
              <span className="flex items-center gap-1"><Globe size={12} /> {org.website.replace('https://', '').replace('http://', '')}</span>
              <span className="bg-gray-100 px-2 py-1 rounded-md max-w-[150px] truncate">{org.address}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDirectory = () => (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Baza Organizacji</h1>
        <button onClick={() => navigateTo('home')} className="p-2 bg-gray-100 rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Szukaj nazwy lub miasta..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between ml-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Wybierz województwo</p>
            {(selectedVoivodeship !== 'Wszystkie' || searchQuery !== '') && (
              <button 
                onClick={() => {
                  setSelectedVoivodeship('Wszystkie');
                  setSearchQuery('');
                }}
                className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider hover:text-emerald-700"
              >
                Wyczyść filtry
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1 bg-gray-50 rounded-2xl border border-gray-100 custom-scrollbar">
            <button 
              onClick={() => setSelectedVoivodeship('Wszystkie')}
              className={cn(
                "px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-center",
                selectedVoivodeship === 'Wszystkie' 
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-sm" 
                  : "bg-white text-gray-600 border-gray-200 hover:border-emerald-200"
              )}
            >
              Wszystkie
            </button>
            {VOIVODESHIPS.map(v => (
              <button 
                key={v}
                onClick={() => setSelectedVoivodeship(v)}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-center",
                  selectedVoivodeship === v 
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm" 
                    : "bg-white text-gray-600 border-gray-200 hover:border-emerald-200"
                )}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredOrganizations.length > 0 ? (
          filteredOrganizations.map((org, index) => (
            <div 
              key={index}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 transition-colors"
            >
              <div className="flex-1 mr-4">
                <h3 className="font-bold text-gray-900 text-sm leading-tight">{org.name}</h3>
                <p className="text-[10px] text-gray-500 mt-1">{org.city} • {org.voivodeship}</p>
                <p className="text-[9px] text-gray-400 mt-0.5">{org.address}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <a 
                  href={`tel:${org.phone.replace(/\s/g, '')}`} 
                  className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors"
                  title="Zadzwoń"
                >
                  <Phone size={18} />
                </a>
                <a 
                  href={org.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors"
                  title="Strona WWW"
                >
                  <Globe size={18} />
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <Search size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">Brak wyników</p>
            <p className="text-xs text-gray-400 mt-1">Spróbuj zmienić filtry lub wyszukiwaną frazę.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans max-w-md mx-auto relative overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-gray-50">
        <div className="flex items-center gap-2">
          <div className="h-14 w-auto flex items-center">
            {/* Logo Fundacji Dziki Projekt - Detailed SVG matching attachment */}
            <svg viewBox="0 0 500 250" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
              {/* Forest Background */}
              <path d="M20 200 L60 80 L100 200 Z" fill="#000" />
              <path d="M70 200 L120 50 L170 200 Z" fill="#000" />
              <path d="M140 200 L200 20 L260 200 Z" fill="#000" />
              <path d="M230 200 L300 10 L370 200 Z" fill="#000" />
              <path d="M340 200 L400 30 L460 200 Z" fill="#000" />
              <path d="M420 200 L460 80 L500 200 Z" fill="#000" />
              
              {/* Deer Silhouette (White) */}
              <path d="M230 190 Q235 140 270 135 Q285 135 295 120 Q295 105 285 95 Q275 85 265 95 Q255 105 255 120 L250 130 Q235 130 230 145 Q225 160 225 190 Z" fill="#fff" />
              <path d="M270 135 Q300 135 315 155 Q330 175 330 205 L320 205 L320 175 Q320 160 305 155 Q290 150 270 135 Z" fill="#fff" />
              <path d="M230 190 L220 210 L235 210 L245 190 Z" fill="#fff" />
              <path d="M275 190 L270 210 L285 210 L290 190 Z" fill="#fff" />
              
              {/* Antlers */}
              <path d="M275 95 L265 75 M275 95 L285 75 M285 95 L295 75 M285 95 L305 85" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
              
              {/* Text */}
              <text x="250" y="245" textAnchor="middle" fill="#000" style={{ font: 'bold 42px serif', letterSpacing: '8px' }}>DZIKI PROJEKT</text>
            </svg>
          </div>
        </div>
        <button onClick={() => setIsMenuOpen(true)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Menu size={24} />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-6 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'home' && renderHome()}
            {currentView === 'guides' && renderGuides()}
            {currentView === 'guide-detail' && renderGuideDetail()}
            {currentView === 'nearest' && renderNearest()}
            {currentView === 'directory' && renderDirectory()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 px-8 py-4 flex justify-between items-center z-30 max-w-md mx-auto">
        <button 
          onClick={() => navigateTo('home')}
          className={cn("flex flex-col items-center gap-1 transition-colors", currentView === 'home' ? "text-emerald-600" : "text-gray-400")}
        >
          <Heart size={24} fill={currentView === 'home' ? "currentColor" : "none"} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Start</span>
        </button>
        <button 
          onClick={() => navigateTo('guides')}
          className={cn("flex flex-col items-center gap-1 transition-colors", (currentView === 'guides' || currentView === 'guide-detail') ? "text-emerald-600" : "text-gray-400")}
        >
          <Stethoscope size={24} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Pomoc</span>
        </button>
        <button 
          onClick={() => navigateTo('nearest')}
          className={cn("flex flex-col items-center gap-1 transition-colors", currentView === 'nearest' ? "text-emerald-600" : "text-gray-400")}
        >
          <MapPin size={24} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Mapa</span>
        </button>
        <button 
          onClick={() => navigateTo('directory')}
          className={cn("flex flex-col items-center gap-1 transition-colors", currentView === 'directory' ? "text-emerald-600" : "text-gray-400")}
        >
          <Search size={24} />
          <span className="text-[10px] font-bold uppercase tracking-wider">Baza</span>
        </button>
      </nav>

      {/* Side Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-3/4 bg-white z-50 shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <Bird className="text-emerald-600" />
                  <span className="font-bold">Menu</span>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-gray-100 rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-1">
                <button onClick={() => navigateTo('home')} className="flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-emerald-600 transition-colors">
                  <Heart size={24} /> Główna
                </button>
                <button onClick={() => navigateTo('guides')} className="flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-emerald-600 transition-colors">
                  <Stethoscope size={24} /> Instrukcje
                </button>
                <button onClick={() => navigateTo('nearest')} className="flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-emerald-600 transition-colors">
                  <MapPin size={24} /> Najbliższe ośrodki
                </button>
                <button onClick={() => navigateTo('directory')} className="flex items-center gap-4 text-xl font-bold text-gray-800 hover:text-emerald-600 transition-colors">
                  <Search size={24} /> Baza organizacji
                </button>
                <a 
                  href="https://ais-dev-ckibufd2g6m33yu57mka73-766357924835.europe-west2.run.app" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors mt-4"
                >
                  <Navigation size={24} /> Link do aplikacji
                </a>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-4 uppercase tracking-widest font-bold">Właściciel aplikacji</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Aplikacja Dzika Pomoc jest własnością i jest prowadzona przez <strong>Fundację Dziki Projekt</strong> z siedzibą w Gorlicach.
                </p>
                <p className="text-[10px] text-gray-400">
                  Link: https://ais-dev-ckibufd2g6m33yu57mka73-766357924835.europe-west2.run.app
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
