import React, { useState, useEffect } from 'react';
import { RefreshCw, Map, Zap, Settings } from 'lucide-react';

// Simulasi komponen lapisan peta yang dapat disembunyikan/ditampilkan
const MapLayer = ({ title, detail, isVisible, icon, color }) => {
    return (
        <div 
            className={`absolute transition-all duration-500 p-2 rounded-lg text-xs md:text-sm font-semibold 
                        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
            style={{ 
                border: `2px dashed ${color}`, 
                backgroundColor: `${color}10`, // Warna background transparan
                color: color, 
                top: `${Math.random() * 60 + 10}%`, 
                left: `${Math.random() * 60 + 10}%`, 
                width: '150px',
                textAlign: 'center'
            }}
        >
            <div className="flex items-center justify-center mb-1">
                {icon}
                <span className="ml-1">{title}</span>
            </div>
            <p className="font-normal text-gray-700 text-xs">{detail}</p>
        </div>
    );
};

// Komponen Utama Aplikasi
const App = () => {
    // State untuk mengontrol mode: 'detail' atau 'clutter-free'
    const [mode, setMode] = useState('detail');
    // State untuk mensimulasikan lokasi pengguna (agar terasa lebih nyata)
    const [userLocation, setUserLocation] = useState({ lat: -6.9, lon: 107.6 });

    const isClutterFree = mode === 'clutter-free';
    
    // Data dummy untuk lapisan yang dianggap 'clutter' saat navigasi cepat
    const clutterLayers = [
        { title: "Warung/Kantin (POI)", detail: "Titik penting, tidak relevan saat buru-buru", icon: <Map size={16} />, color: "#e74c3c" },
        { title: "Nama Desa Terdekat", detail: "Label kecil di kaki gunung", icon: <Settings size={16} />, color: "#3498db" },
        { title: "Jalur Alternatif", detail: "Jalur sekunder yang jarang dilewati", icon: <Zap size={16} />, color: "#f39c12" },
    ];

    // Fungsi untuk mensimulasikan navigasi cepat (mengganti mode)
    const handleToggleMode = () => {
        setMode(isClutterFree ? 'detail' : 'clutter-free');
    };

    // Fungsi untuk mensimulasikan pembaruan lokasi
    useEffect(() => {
        const interval = setInterval(() => {
            setUserLocation(prev => ({
                lat: prev.lat + (Math.random() * 0.0002 - 0.0001),
                lon: prev.lon + (Math.random() * 0.0002 - 0.0001)
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);


    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
            <script src="https://cdn.tailwindcss.com"></script>
            <div className="w-full max-w-4xl bg-white shadow-xl rounded-xl p-6">
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2 border-b pb-2">
                    Prototipe IMK: Peta *Clutter-Free* Hiking
                </h1>
                <p className="text-sm text-gray-500 mb-6">
                    Mengevaluasi pengurangan *Cognitive Load* dengan menyembunyikan lapisan detail (Clutter) saat navigasi cepat.
                </p>

                {/* Kontrol Mode Peta */}
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg shadow-inner mb-6">
                    <div>
                        <p className="text-lg font-bold">Mode Aktif:</p>
                        <p className={`text-2xl font-extrabold ${isClutterFree ? 'text-orange-600' : 'text-green-600'}`}>
                            {isClutterFree ? 'CLUTTER-FREE' : 'DETAIL PENUH'}
                        </p>
                    </div>
                    <button 
                        onClick={handleToggleMode}
                        className={`px-6 py-3 rounded-full font-bold text-white transition duration-300 transform hover:scale-105 shadow-lg
                                   ${isClutterFree ? 'bg-green-500 hover:bg-green-700' : 'bg-orange-500 hover:bg-orange-700'}`}
                    >
                        {isClutterFree ? 'Beralih ke Mode DETAIL (Perencanaan)' : 'Beralih ke Mode CLUTTER-FREE (Navigasi Cepat)'}
                    </button>
                </div>

                {/* Area Peta */}
                <div className="relative w-full h-96 bg-gray-700 rounded-lg overflow-hidden shadow-2xl">
                    
                    {/* Lapisan Dasar (Kontur & Jalur Utama - SELALU TERLIHAT) */}
                    <div className="absolute inset-0 flex items-center justify-center bg-green-500 bg-opacity-10 text-center border-4 border-green-700">
                        <div className="p-8 bg-white/70 rounded-lg backdrop-blur-sm shadow-xl">
                            <h2 className="text-xl font-bold text-gray-800">
                                PETA TOPO: GARIS KONTUR & JALUR UTAMA
                            </h2>
                            <p className="text-sm text-green-700 mt-1">
                                (Lapisan Esensial: Selalu Tampil)
                            </p>
                        </div>
                    </div>

                    {/* Lokasi Pengguna (Pusat Navigasi) */}
                    <div 
                        className="absolute w-8 h-8 rounded-full bg-blue-600 border-4 border-white shadow-xl"
                        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                        title={`Lokasi: ${userLocation.lat.toFixed(4)}, ${userLocation.lon.toFixed(4)}`}
                    >
                    </div>
                    
                    {/* Lapisan Clutter yang dapat disembunyikan/ditampilkan */}
                    {clutterLayers.map((layer, index) => (
                        <MapLayer 
                            key={index}
                            title={layer.title}
                            detail={layer.detail}
                            icon={layer.icon}
                            color={layer.color}
                            isVisible={!isClutterFree} // Tampil hanya jika BUKAN Clutter-Free
                        />
                    ))}

                    {/* Indikator Mode */}
                    <div className="absolute bottom-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-md text-xs font-mono">
                        Visual Mode: {mode.toUpperCase()}
                    </div>

                </div>

                {/* Penjelasan IMK */}
                <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
                    <h3 className="text-lg font-bold text-blue-800">Prinsip IMK yang Diimplementasikan:</h3>
                    <ul className="list-disc list-inside text-gray-700 text-sm mt-2 space-y-1">
                        <li>**Pengurangan *Clutter***: Dalam mode *Clutter-Free*, Lapisan POI dan Label disembunyikan (opacity: 0) untuk menghindari kekacauan visual.</li>
                        <li>***Cognitive Load***: Dengan menyajikan informasi yang sangat minimalis, beban kognitif pengguna saat melakukan tugas kritis (seperti melihat kompas dan arah) dapat berkurang, sesuai untuk "Navigasi Cepat".</li>
                        <li>**Konsistensi Feedback**: Perubahan mode ditunjukkan dengan jelas pada tombol dan status, memberikan *feedback* instan kepada pengguna.</li>
                    </ul>
                </div>

            </div>
        </div>
    );
}

export default App;
