// src/components/TürkiyeHaritası.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import REGIONS_DATA from '../../../features/map_model';

const Map = () => {
  const navigate = useNavigate();

  const handleRegionClick = (regionId) => {
    // Detay sayfasına yönlendirme (Örn: /regions/marmara)
    navigate(`/regions/${regionId}`); 
  };

  return (
    <div className="map-container bg-gray-100 p-6 rounded-xl shadow-inner border border-gray-200">
      <img src="src\assets\tr.svg" alt="" />
      {/* <svg 
        viewBox="0 0 850 600" 
        className="w-full h-auto"
      >
        {REGIONS_DATA.map((region) => (
          <path
            key={region.id}
            d={region.d} 
            fill="#34D399" // Yeşil/Tarım Rengi
            stroke="#1F2937"
            strokeWidth="1.5"
            className="cursor-pointer transition-all duration-300 ease-in-out 
                       hover:fill-indigo-500 hover:scale-[1.01] transform"
            onClick={() => handleRegionClick(region.id)}
          >
            <title>{region.name} - Detaylar için tıklayın</title>
          </path>
        ))}
      </svg> */}
    </div>
  );
};

export default Map;