import React, { useState, useEffect } from 'react';
import { 
  Compass, ArrowRight, MonitorPlay, 
  Palette, Briefcase, Stethoscope, Users, GraduationCap, 
  ChevronRight, RefreshCcw, Sparkles, Target, Zap,
  PlayCircle, Menu, X
} from 'lucide-react';

// Custom Youtube Icon SVG
const YoutubeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

// --- DATA SOURCE ---
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Apa aktivitas yang paling membuatmu lupa waktu saat melakukannya?",
    options: [
      { text: "Memecahkan teka-teki logika atau membangun sistem digital", category: "tech" },
      { text: "Mengekspresikan ide melalui visual, warna, atau komposisi", category: "art" },
      { text: "Menyusun strategi strategi untuk mencapai target finansial", category: "business" },
      { text: "Meneliti fenomena alam atau mencoba memahami cara kerja tubuh", category: "science" },
      { text: "Mendengarkan keluh kesah orang lain dan memberikan solusi", category: "social" }
    ]
  },
  {
    id: 2,
    question: "Jika kamu diberikan dana untuk membuat proyek, proyek apa yang kamu pilih?",
    options: [
      { text: "Mengembangkan aplikasi yang memudahkan hidup orang banyak", category: "tech" },
      { text: "Membuat pameran seni atau memproduksi film pendek", category: "art" },
      { text: "Mendirikan startup atau bisnis yang menguntungkan", category: "business" },
      { text: "Melakukan riset laboratorium untuk menemukan obat baru", category: "science" },
      { text: "Membangun komunitas atau yayasan pendidikan untuk masyarakat", category: "social" }
    ]
  },
  {
    id: 3,
    question: "Dalam sebuah tim, peran mana yang paling membuatmu merasa bermakna?",
    options: [
      { text: "Si 'Problem Solver' yang menangani masalah teknis", category: "tech" },
      { text: "Si 'Kreator' yang memastikan tampilan dan konsep menarik", category: "art" },
      { text: "Si 'Pemimpin' yang mengatur strategi dan eksekusi", category: "business" },
      { text: "Si 'Analis' yang menyediakan data dan fakta akurat", category: "science" },
      { text: "Si 'Komunikator' yang menjaga harmoni dan kolaborasi", category: "social" }
    ]
  },
  {
    id: 4,
    question: "Apa tujuan utama karir yang ingin kamu capai?",
    options: [
      { text: "Menciptakan teknologi yang inovatif", category: "tech" },
      { text: "Meninggalkan warisan karya kreatif", category: "art" },
      { text: "Membangun kemandirian finansial", category: "business" },
      { text: "Menemukan jawaban ilmiah baru", category: "science" },
      { text: "Menciptakan perubahan sosial positif", category: "social" }
    ]
  }
];

const RESULTS_DATA = {
  tech: {
    title: "Technologist & Architect",
    theme: "from-blue-600 to-indigo-700",
    icon: <MonitorPlay className="w-10 h-10 md:w-12 md:h-12" />,
    description: "Dunia digital adalah kanvasmu. Kamu memiliki kemampuan analitis yang tajam untuk mengubah logika menjadi solusi nyata melalui teknologi.",
    careerPaths: ["Software Engineer", "AI Specialist", "Cyber Security", "Product Manager"],
    roadmap: [
      { step: "01", title: "Logical Foundation", desc: "Kuasai algoritma dasar dan logika pemrograman." },
      { step: "02", title: "Domain Mastery", desc: "Pilih jalur spesifik: Web, Mobile, atau AI." },
      { step: "03", title: "Real-world Project", desc: "Bangun aplikasi fungsional yang menyelesaikan masalah nyata." }
    ],
    youtubeLinks: [
      { title: "Belajar Programming dari Nol", url: "https://www.youtube.com/watch?v=l1W2OwV5rgY", channel: "Web Programming UNPAS" },
      { title: "Roadmap Software Engineer", url: "https://www.youtube.com/watch?v=Sccm7mAs2V8", channel: "Dea Afrizal" }
    ]
  },
  art: {
    title: "Creative Visionary",
    theme: "from-pink-500 to-rose-600",
    icon: <Palette className="w-10 h-10 md:w-12 md:h-12" />,
    description: "Kamu melihat dunia dari lensa yang berbeda. Estetika dan konsep adalah kekuatan utamamu dalam berkomunikasi.",
    careerPaths: ["UI/UX Designer", "Creative Director", "Animator", "Fashion Designer"],
    roadmap: [
      { step: "01", title: "Design Principles", desc: "Pelajari teori warna, tipografi, dan komposisi." },
      { step: "02", title: "Tool Proficiency", desc: "Kuasai industri standar: Figma atau Adobe CC." },
      { step: "03", title: "Curation", desc: "Bangun portfolio yang menceritakan proses kreatifmu." }
    ],
    youtubeLinks: [
      { title: "Dasar Desain Grafis", url: "https://www.youtube.com/watch?v=ZfO3uW1qUaU", channel: "Rio Purba" },
      { title: "Tutorial Figma Pemula", url: "https://www.youtube.com/watch?v=Yn7V6j995oI", channel: "Dwinawan" }
    ]
  },
  business: {
    title: "Business Strategist",
    theme: "from-amber-500 to-orange-600",
    icon: <Briefcase className="w-10 h-10 md:w-12 md:h-12" />,
    description: "Kamu adalah arsitek peluang. Kemampuanmu dalam melihat nilai dan mengatur orang adalah kunci kesuksesan organisasi.",
    careerPaths: ["Entrepreneur", "Investment Banker", "Digital Marketer", "Consultant"],
    roadmap: [
      { step: "01", title: "Economics 101", desc: "Pahami fundamental pasar dan laporan keuangan." },
      { step: "02", title: "Growth Marketing", desc: "Pelajari cara menjangkau konsumen secara digital." },
      { step: "03", title: "Leadership", desc: "Asah kemampuan negosiasi dan manajemen tim." }
    ],
    youtubeLinks: [
      { title: "Strategi Bisnis & Startup", url: "https://www.youtube.com/watch?v=vVjI20n20fQ", channel: "Raymond Chin" },
      { title: "Fundamental Marketing", url: "https://www.youtube.com/watch?v=uK1X_I1A-7c", channel: "Akademi Instagram" }
    ]
  },
  science: {
    title: "Scientific Explorer",
    theme: "from-emerald-500 to-teal-600",
    icon: <Stethoscope className="w-10 h-10 md:w-12 md:h-12" />,
    description: "Rasa ingin tahumu adalah bahan bakar kemajuan. Kamu mencari kebenaran melalui data, observasi, dan eksperimen.",
    careerPaths: ["Medical Doctor", "Researcher", "Biotechnologist", "Data Scientist"],
    roadmap: [
      { step: "01", title: "Scientific Method", desc: "Perdalam pemahaman tentang metodologi penelitian." },
      { step: "02", title: "Lab Work", desc: "Dapatkan pengalaman praktis melalui magang atau riset." },
      { step: "03", title: "Contribution", desc: "Publikasikan temuan atau terapkan ilmu di lapangan." }
    ],
    youtubeLinks: [
      { title: "Sains & Kehidupan", url: "https://www.youtube.com/watch?v=wX2pT8hKkF8", channel: "Kok Bisa?" },
      { title: "Dunia Kedokteran", url: "https://www.youtube.com/watch?v=6mE9pYF_v6g", channel: "Clarin Hayes" }
    ]
  },
  social: {
    title: "Humanitarian Leader",
    theme: "from-purple-500 to-indigo-600",
    icon: <Users className="w-10 h-10 md:w-12 md:h-12" />,
    description: "Empati adalah kekuatanmu. Kamu memiliki panggilan untuk memperbaiki tatanan sosial dan membantu sesama.",
    careerPaths: ["Psychologist", "Diplomat", "Legal Consultant", "Social Worker"],
    roadmap: [
      { step: "01", title: "Human Behavior", desc: "Pelajari dasar sosiologi dan psikologi manusia." },
      { step: "02", title: "Public Speaking", desc: "Asah kemampuan persuasi untuk advokasi." },
      { step: "03", title: "Policy Impact", desc: "Terjun langsung dalam organisasi non-profit." }
    ],
    youtubeLinks: [
      { title: "Memahami Psikologi", url: "https://www.youtube.com/watch?v=FmS_I6u_WpU", channel: "Satu Persen" },
      { title: "Isu Sosial & Narasi", url: "https://www.youtube.com/watch?v=R03A4-S_Mtc", channel: "Narasi" }
    ]
  }
};

// --- SUB-COMPONENTS ---

const Navbar = ({ onHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={onHome}>
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-800">
            Future<span className="text-indigo-600">Path</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <button onClick={onHome} className="hover:text-indigo-600 transition-colors">Beranda</button>
          <button className="hover:text-indigo-600 transition-colors">Analisis</button>
          <button className="hover:text-indigo-600 transition-colors">Tentang Kami</button>
          <button className="px-5 py-2.5 bg-slate-900 text-white rounded-full hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100">Hubungi Kami</button>
        </div>

        <button className="md:hidden text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4 animate-in slide-in-from-top-2">
          <button onClick={() => { onHome(); setIsMenuOpen(false); }} className="block w-full text-left font-semibold text-slate-600">Beranda</button>
          <button className="block w-full text-left font-semibold text-slate-600">Tentang Kami</button>
          <button className="block w-full py-3 bg-indigo-600 text-white rounded-xl text-center font-bold">Mulai Sekarang</button>
        </div>
      )}
    </nav>
  );
};

export default function App() {
  const [view, setView] = useState('home'); // home, quiz, result, roadmap
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({});
  const [resultKey, setResultKey] = useState('tech');

  const startQuiz = () => {
    setScores({});
    setCurrentQ(0);
    setView('quiz');
    window.scrollTo(0, 0);
  };

  const handleAnswer = (category) => {
    const newScores = { ...scores, [category]: (scores[category] || 0) + 1 };
    setScores(newScores);

    if (currentQ < QUIZ_QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      const winner = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setResultKey(winner);
      setView('result');
    }
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-slate-900 font-sans selection:bg-indigo-100">
      <Navbar onHome={() => setView('home')} />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* VIEW: HOME */}
        {view === 'home' && (
          <div className="text-center py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black tracking-widest uppercase mb-8">
              <Sparkles size={14} className="animate-pulse" /> Platform Karir Siswa #1
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Temukan Passion-mu, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
                Rancang Masa Depanmu
              </span>
            </h1>
            <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
              Analisis cerdas untuk membantu Anda menentukan jalur karir dan jurusan universitas yang paling sesuai dengan kepribadian unik Anda.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <button 
                onClick={startQuiz}
                className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 group"
              >
                Mulai Kuesioner Sekarang <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                Pelajari Metode Kami
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { icon: <Target className="text-blue-500" />, t: "Analisis Akurat", d: "Menggunakan algoritma psikometri terbaru." },
                { icon: <Zap className="text-amber-500" />, t: "Instan & Mudah", d: "Dapatkan hasil lengkap hanya dalam 3 menit." },
                { icon: <GraduationCap className="text-purple-500" />, t: "Roadmap Belajar", d: "Panduan belajar spesifik per bidang karir." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all text-left">
                  <div className="mb-6 p-4 bg-slate-50 w-fit rounded-2xl">{item.icon}</div>
                  <h3 className="font-bold text-xl mb-2">{item.t}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: QUIZ */}
        {view === 'quiz' && (
          <div className="max-w-2xl mx-auto animate-in zoom-in-95">
            <div className="mb-10 text-center">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400">Progres Analisis</span>
                <span className="text-sm font-black text-indigo-600">{Math.round(((currentQ + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-500" 
                  style={{ width: `${((currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%` }} 
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-12 leading-snug">
                {QUIZ_QUESTIONS[currentQ].question}
              </h2>
            </div>

            <div className="space-y-4">
              {QUIZ_QUESTIONS[currentQ].options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => handleAnswer(opt.category)}
                  className="w-full text-left p-6 bg-white border border-slate-200 rounded-2xl hover:border-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-between group shadow-sm"
                >
                  <span className="text-slate-700 font-semibold md:text-lg">{opt.text}</span>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shrink-0 ml-4">
                    <ChevronRight size={20} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: RESULT */}
        {view === 'result' && (
          <div className="max-w-4xl mx-auto text-center animate-in fade-in zoom-in-95 duration-500">
            <div className={`mx-auto w-20 h-20 md:w-24 md:h-24 bg-gradient-to-tr ${RESULTS_DATA[resultKey].theme} rounded-[2rem] flex items-center justify-center text-white shadow-2xl mb-10`}>
              {RESULTS_DATA[resultKey].icon}
            </div>
            <h3 className="text-indigo-600 font-black tracking-widest uppercase text-xs md:text-sm mb-4">Hasil Analisis Karir</h3>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">{RESULTS_DATA[resultKey].title}</h2>
            <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              {RESULTS_DATA[resultKey].description}
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {RESULTS_DATA[resultKey].careerPaths.map((path, i) => (
                <span key={i} className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 shadow-sm">
                  {path}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => setView('roadmap')}
                className="w-full sm:w-auto px-10 py-5 font-bold text-white bg-slate-900 rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200"
              >
                Lihat Roadmap & Video Belajar
              </button>
              <button 
                onClick={startQuiz}
                className="w-full sm:w-auto px-10 py-5 font-bold text-slate-600 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCcw size={18} /> Ulangi Tes
              </button>
            </div>
          </div>
        )}

        {/* VIEW: ROADMAP */}
        {view === 'roadmap' && (
          <div className="animate-in fade-in duration-500">
            <div className={`p-8 md:p-16 rounded-[2.5rem] bg-gradient-to-br ${RESULTS_DATA[resultKey].theme} text-white mb-16 shadow-2xl relative overflow-hidden`}>
               <div className="relative z-10">
                <button onClick={() => setView('result')} className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg mb-8 flex items-center gap-2 text-xs font-bold transition-all">
                  <ArrowRight className="rotate-180 w-4 h-4" /> Kembali
                </button>
                <h2 className="text-3xl md:text-5xl font-black mb-4">Jalur Belajar {RESULTS_DATA[resultKey].title}</h2>
                <p className="text-white/80 max-w-xl text-lg">Ikuti langkah-langkah strategis ini untuk mulai membangun pondasi karirmu.</p>
               </div>
               <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-10 scale-[2] rotate-12 hidden lg:block pointer-events-none">
                 {RESULTS_DATA[resultKey].icon}
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <Target className="text-indigo-600" /> Tahapan Persiapan
                </h3>
                <div className="space-y-10 relative">
                  <div className="absolute left-7 top-0 bottom-0 w-0.5 bg-slate-100 hidden sm:block" />
                  {RESULTS_DATA[resultKey].roadmap.map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row gap-6 relative">
                      <div className={`w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-tr ${RESULTS_DATA[resultKey].theme} flex items-center justify-center text-white font-black text-xl shadow-lg z-10 mx-auto sm:mx-0`}>
                        {item.step}
                      </div>
                      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm flex-1 text-center sm:text-left">
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                        <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl sticky top-24">
                  <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                    <YoutubeIcon className="text-red-600 w-5 h-5" /> Video Rekomendasi
                  </h4>
                  <div className="space-y-4 mb-8">
                    {RESULTS_DATA[resultKey].youtubeLinks.map((video, i) => (
                      <a 
                        key={i} 
                        href={video.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block p-4 bg-slate-50 rounded-2xl hover:bg-red-50 hover:border-red-200 border border-transparent transition-all group"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <PlayCircle className="text-red-600 w-5 h-5 group-hover:scale-110 transition-transform" />
                          <span className="font-bold text-slate-800 text-sm leading-tight">{video.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase ml-8">Channel: {video.channel}</span>
                      </a>
                    ))}
                  </div>
                  <button 
                    onClick={() => { setView('home'); window.scrollTo(0, 0); }}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all flex items-center justify-center gap-2"
                  >
                    Selesai & Ke Beranda
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      <footer className="py-12 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Compass size={20} />
            <span className="font-bold text-sm">FuturePath Indonesia</span>
          </div>
          <p className="text-slate-400 text-sm font-medium text-center md:text-left">
            © 2024 FuturePath. Membangun Generasi Emas melalui Orientasi Karir Tepat Sasaran.
          </p>
        </div>
      </footer>
    </div>
  );
}