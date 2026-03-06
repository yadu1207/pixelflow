import { useState } from 'react';

// --- DATA ---
const GALLERY_DATA: Record<string, { id: number; url: string; title: string }[]> = {
  Nature: [
    { id: 101, url: 'https://picsum.photos/id/10/800/600', title: 'Mountain Path' },
    { id: 102, url: 'https://picsum.photos/id/1018/800/600', title: 'Old Valley' },
    { id: 103, url: 'https://picsum.photos/id/1031/800/600', title: 'Forest Edge' },
    { id: 104, url: 'https://picsum.photos/id/15/800/600', title: 'Tropical Waterfall' },
    { id: 105, url: 'https://picsum.photos/id/28/800/600', title: 'Forest Sunlight' },
    { id: 106, url: 'https://picsum.photos/id/46/800/600', title: 'Autumn Fog' },
    { id: 107, url: 'https://picsum.photos/id/54/800/600', title: 'Mountain Lake' },
  ],
  Tech: [
    { id: 201, url: 'https://picsum.photos/id/2/800/600', title: 'Developer Setup' },
    { id: 202, url: 'https://picsum.photos/id/160/800/600', title: 'Laptop Work' },
    { id: 203, url: 'https://picsum.photos/id/367/800/600', title: 'Code Terminal' },
    { id: 204, url: 'https://picsum.photos/id/445/800/600', title: 'Digital Circuit' },
    { id: 205, url: 'https://picsum.photos/id/486/800/600', title: 'Retro Hardware' },
    { id: 206, url: 'https://picsum.photos/id/514/800/600', title: 'Mobile Focus' },
    { id: 207, url: 'https://picsum.photos/id/529/800/600', title: 'Server Room' },
  ],
  Architecture: [
    { id: 301, url: 'https://picsum.photos/id/180/800/600', title: 'Modern Office' },
    { id: 302, url: 'https://picsum.photos/id/192/800/600', title: 'Skyscraper' },
    { id: 303, url: 'https://picsum.photos/id/201/800/600', title: 'Brutalism' },
    { id: 304, url: 'https://picsum.photos/id/122/800/600', title: 'Glass Bridge' },
    { id: 305, url: 'https://picsum.photos/id/316/800/600', title: 'Classic Arch' },
    { id: 306, url: 'https://picsum.photos/id/322/800/600', title: 'Staircase Detail' },
    { id: 307, url: 'https://picsum.photos/id/431/800/600', title: 'Urban Geometry' },
  ]
};

const imageData = Object.entries(GALLERY_DATA).flatMap(([category, photos]) => 
  photos.map(photo => ({ ...photo, category }))
);

interface ImageItem { id: number; url: string; title: string; category: string; }

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedImg, setSelectedImg] = useState<ImageItem | null>(null);

  const categories = ['All', ...Object.keys(GALLERY_DATA)];

  const filteredImages = imageData.filter((img) => {
    const matchesSearch = img.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || img.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-12 selection:bg-blue-500/30" style={{ fontFamily: '"Inter", sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Aesthetic Header */}
        <header className="mb-20 text-center space-y-4">
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter uppercase leading-none">
            PIXEL<span className="italic font-serif text-blue-500" style={{ fontFamily: '"Playfair Display", serif' }}>Flow</span>
          </h1>
          <div className="flex items-center justify-center gap-4">
            <span className="h-[1px] w-12 bg-gray-800"></span>
            <p className="text-gray-500 font-bold tracking-[0.5em] uppercase text-[10px]">Collection 2026</p>
            <span className="h-[1px] w-12 bg-gray-800"></span>
          </div>
        </header>

        {/* Controls */}
        <div className="sticky top-6 z-40 mb-16 flex flex-col md:flex-row gap-8 items-center justify-between bg-black/60 backdrop-blur-3xl p-6 rounded-[2.5rem] border border-white/5 shadow-2xl">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="SEARCH CATALOGUE..." 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder:text-gray-600 text-xs font-bold tracking-widest"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all whitespace-nowrap ${
                  category === cat 
                  ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)]' 
                  : 'text-gray-500 hover:text-white border border-white/10 hover:border-white/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-10 space-y-10">
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              className="break-inside-avoid group relative cursor-crosshair overflow-hidden rounded-[2rem] border border-white/5 bg-[#0a0a0a] transition-all duration-700 hover:border-blue-500/30"
              onClick={() => setSelectedImg(img)}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <span className="text-blue-500 text-[9px] font-black uppercase tracking-[0.3em] mb-2">
                  {img.category}
                </span>
                <h3 className="text-2xl font-serif italic font-black text-white" style={{ fontFamily: '"Playfair Display", serif' }}>
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 bg-black/98 z-50 flex flex-col items-center justify-center p-8 animate-in fade-in duration-500" 
          onClick={() => setSelectedImg(null)}
        >
          <div className="max-w-6xl w-full flex flex-col items-center gap-8" onClick={e => e.stopPropagation()}>
            <div className="relative group">
               <img 
                src={selectedImg.url} 
                className="max-h-[70vh] w-auto rounded-xl shadow-[0_0_100px_rgba(0,0,0,1)] grayscale-0" 
                alt={selectedImg.title}
              />
            </div>
            <div className="text-center space-y-2">
              <p className="text-blue-500 text-[10px] font-black tracking-[0.5em] uppercase">{selectedImg.category}</p>
              <h2 className="text-5xl md:text-7xl font-serif italic text-white" style={{ fontFamily: '"Playfair Display", serif' }}>{selectedImg.title}</h2>
              <button 
                className="mt-8 px-12 py-4 border border-white/20 text-white rounded-full font-black hover:bg-white hover:text-black transition-all text-[10px] tracking-[0.3em] uppercase"
                onClick={() => setSelectedImg(null)}
              >
                BACK TO GALLERY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}