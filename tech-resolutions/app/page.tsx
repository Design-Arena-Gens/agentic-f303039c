'use client';

import { useState, useRef, useEffect } from 'react';

interface Resolution {
  id: string;
  text: string;
  category: string;
}

export default function Home() {
  const [resolutions, setResolutions] = useState<Resolution[]>([]);
  const [currentResolution, setCurrentResolution] = useState('');
  const [currentCategory, setCurrentCategory] = useState('learning');
  const [isRecording, setIsRecording] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLDivElement>(null);

  const categories = [
    { value: 'learning', label: '📚 Learning', color: 'from-blue-500 to-cyan-500' },
    { value: 'building', label: '🛠️ Building', color: 'from-purple-500 to-pink-500' },
    { value: 'career', label: '💼 Career', color: 'from-green-500 to-emerald-500' },
    { value: 'health', label: '💪 Health', color: 'from-orange-500 to-red-500' },
    { value: 'productivity', label: '⚡ Productivity', color: 'from-yellow-500 to-amber-500' },
  ];

  const addResolution = () => {
    if (currentResolution.trim()) {
      setResolutions([
        ...resolutions,
        {
          id: Date.now().toString(),
          text: currentResolution,
          category: currentCategory,
        },
      ]);
      setCurrentResolution('');
    }
  };

  const removeResolution = (id: string) => {
    setResolutions(resolutions.filter((r) => r.id !== id));
  };

  const getCategoryColor = (category: string) => {
    return categories.find((c) => c.value === category)?.color || 'from-gray-500 to-gray-700';
  };

  const getCategoryLabel = (category: string) => {
    return categories.find((c) => c.value === category)?.label || category;
  };

  const playVideo = () => {
    setIsPlaying(true);
    setCurrentSlide(0);
  };

  const stopVideo = () => {
    setIsPlaying(false);
    setCurrentSlide(0);
  };

  useEffect(() => {
    if (isPlaying && currentSlide < resolutions.length + 2) {
      const timer = setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
      }, 3000);
      return () => clearTimeout(timer);
    } else if (isPlaying && currentSlide >= resolutions.length + 2) {
      setIsPlaying(false);
      setCurrentSlide(0);
    }
  }, [isPlaying, currentSlide, resolutions.length]);

  const downloadAsHTML = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My 2025 Tech Resolutions</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; background: #000; color: #fff; overflow: hidden; }
        .slide {
            display: none;
            width: 100vw;
            height: 100vh;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 4rem;
        }
        .slide.active { display: flex; flex-direction: column; }
        .title-slide { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
        .title-slide h1 { font-size: 5rem; margin-bottom: 2rem; animation: fadeIn 1s; }
        .title-slide p { font-size: 2rem; opacity: 0.9; animation: fadeIn 1.5s; }
        .end-slide { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
        .end-slide h2 { font-size: 4rem; margin-bottom: 2rem; animation: fadeIn 1s; }
        .resolution-slide {
            background: linear-gradient(135deg, var(--color-start) 0%, var(--color-end) 100%);
        }
        .category { font-size: 2rem; margin-bottom: 2rem; opacity: 0.9; animation: slideUp 0.8s; }
        .resolution-text {
            font-size: 3.5rem;
            font-weight: bold;
            max-width: 1200px;
            line-height: 1.4;
            animation: slideUp 1s;
        }
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    </style>
</head>
<body>
    <div class="slide active title-slide">
        <h1>🚀 My 2025 Tech Resolutions</h1>
        <p>Let's make this year amazing!</p>
    </div>
    ${resolutions.map((r) => {
      const cat = categories.find((c) => c.value === r.category);
      const colors = cat?.color.replace('from-', '').replace('to-', '').split(' ') || ['3b82f6', '06b6d4'];
      return `
    <div class="slide resolution-slide" style="--color-start: #${colors[0].replace('-500', '')}; --color-end: #${colors[1].replace('-500', '')};">
        <div class="category">${getCategoryLabel(r.category)}</div>
        <div class="resolution-text">${r.text}</div>
    </div>`;
    }).join('')}
    <div class="slide end-slide">
        <h2>✨ Let's Build the Future!</h2>
        <p style="font-size: 2rem; margin-top: 2rem;">2025</p>
    </div>
    <script>
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');

        function showNextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        setInterval(showNextSlide, 3000);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') showNextSlide();
            if (e.key === 'ArrowLeft') {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                slides[currentSlide].classList.add('active');
            }
        });
    </script>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tech-resolutions-2025.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {!isPlaying ? (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-white mb-4 animate-fade-in">
              🚀 Tech Resolutions 2025
            </h1>
            <p className="text-xl text-purple-200">
              Create your tech goals video for the new year
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-4">Add Resolution</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">
                  Category
                </label>
                <select
                  value={currentCategory}
                  onChange={(e) => setCurrentCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value} className="bg-slate-900">
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-purple-200 mb-2">
                  Resolution
                </label>
                <textarea
                  value={currentResolution}
                  onChange={(e) => setCurrentResolution(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      addResolution();
                    }
                  }}
                  placeholder="e.g., Learn Rust and build a CLI tool"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-[100px]"
                />
              </div>

              <button
                onClick={addResolution}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-[1.02]"
              >
                Add Resolution
              </button>
            </div>
          </div>

          {resolutions.length > 0 && (
            <>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Your Resolutions ({resolutions.length})
                </h2>
                <div className="space-y-3">
                  {resolutions.map((resolution) => (
                    <div
                      key={resolution.id}
                      className={`bg-gradient-to-r ${getCategoryColor(resolution.category)} p-4 rounded-lg flex items-start justify-between`}
                    >
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white/80 mb-1">
                          {getCategoryLabel(resolution.category)}
                        </div>
                        <div className="text-white font-medium">{resolution.text}</div>
                      </div>
                      <button
                        onClick={() => removeResolution(resolution.id)}
                        className="ml-4 text-white/80 hover:text-white text-xl"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={playVideo}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] text-lg"
                >
                  ▶️ Play Video
                </button>
                <button
                  onClick={downloadAsHTML}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] text-lg"
                >
                  💾 Download HTML
                </button>
              </div>
            </>
          )}

          {resolutions.length === 0 && (
            <div className="text-center py-12 text-purple-200">
              <p className="text-xl">Add your first resolution to get started! 🎯</p>
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-screen h-screen" ref={videoRef}>
          {currentSlide === 0 && (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-purple-800 flex flex-col items-center justify-center animate-fade-in">
              <h1 className="text-7xl font-bold text-white mb-6 animate-slide-up">
                🚀 My 2025 Tech Resolutions
              </h1>
              <p className="text-3xl text-white/90 animate-slide-up-delay">
                Let&apos;s make this year amazing!
              </p>
            </div>
          )}

          {currentSlide > 0 && currentSlide <= resolutions.length && (
            <div
              className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(
                resolutions[currentSlide - 1].category
              )} flex flex-col items-center justify-center p-16 animate-fade-in`}
            >
              <div className="text-3xl text-white/90 mb-8 animate-slide-up">
                {getCategoryLabel(resolutions[currentSlide - 1].category)}
              </div>
              <div className="text-6xl font-bold text-white text-center max-w-5xl leading-tight animate-slide-up-delay">
                {resolutions[currentSlide - 1].text}
              </div>
            </div>
          )}

          {currentSlide === resolutions.length + 1 && (
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-600 flex flex-col items-center justify-center animate-fade-in">
              <h2 className="text-7xl font-bold text-white mb-8 animate-slide-up">
                ✨ Let&apos;s Build the Future!
              </h2>
              <p className="text-4xl text-white/90 animate-slide-up-delay">2025</p>
            </div>
          )}

          <button
            onClick={stopVideo}
            className="absolute top-8 right-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-semibold transition-all z-10"
          >
            ✕ Exit
          </button>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
            {[...Array(resolutions.length + 2)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentSlide ? 'bg-white w-8' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        .animate-slide-up-delay {
          animation: slide-up 1s ease-out;
        }
      `}</style>
    </div>
  );
}
