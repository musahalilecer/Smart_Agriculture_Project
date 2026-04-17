import React from 'react';

const Table = ({ data, renderActions }) => {
  // Başlıklar
  const headers = [
    "Konum & Ürün", 
    "Hava Durumu (T2M)", 
    "Nem & Yağış", 
    "Rüzgar & Enerji", 
    "Toprak Analizi (0-7cm)", 
    "Toprak Analizi (7-28cm)"
  ];

  return (
    <div className="relative overflow-x-auto shadow-2xl sm:rounded-3xl border border-gray-100">
      <table className="w-full text-sm text-left text-gray-500 bg-white">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50/50 border-b">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-4 font-black tracking-wider">{h}</th>
            ))}
            {renderActions && <th className="px-6 py-4 text-right">İşlemler</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data && data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-blue-50/30 transition-colors group">
                
                {/* Konum ve Ürün - ID'ler yerine isimler geliyorsa güncellenebilir */}
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-900 text-base">
                    ID: {row.city_id}
                  </div>
                  <div className="text-xs text-blue-500 font-medium uppercase">
                    Ürün ID: {row.crop_id} — {row.year}
                  </div>
                </td>

                {/* Hava Durumu - Sıcaklık Grubu (T2M) */}
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-orange-600 font-extrabold text-lg">
                      {row.t2m}°C
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Min: {row.t2m_min}° / Max: {row.t2m_max}°
                    </span>
                  </div>
                </td>

                {/* Nem ve Yağış (RH2M & PRECTOTCORR) */}
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      <span className="font-medium text-gray-700">%{row.rh2m} Nem</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <span>🌧️ {row.prectotcorr} mm</span>
                    </div>
                  </div>
                </td>

                {/* Rüzgar ve Solar Enerji (WS2M & ALLSKY_SFC_SW_DWN) */}
                <td className="px-6 py-4">
                  <div className="text-xs space-y-1 text-gray-600 font-medium">
                    <div>💨 Rüzgar: {row.ws2m} m/s</div>
                    <div>☀️ Radyasyon: {row.allsky_sfc_sw_dwn}</div>
                  </div>
                </td>

                {/* Toprak Üst Katman (0-7) */}
                <td className="px-6 py-4 bg-green-50/20">
                  <div className="text-xs font-bold text-green-700">
                    Nem: %{row.soil_moisture_0_7}
                  </div>
                  <div className="text-[10px] text-green-600/70">
                    Sıcaklık: {row.soil_temp_0_7}°C
                  </div>
                </td>

                {/* Toprak Alt Katman (7-28) */}
                <td className="px-6 py-4 bg-orange-50/20">
                  <div className="text-xs font-bold text-orange-700">
                    Nem: %{row.soil_moisture_7_28}
                  </div>
                  <div className="text-[10px] text-orange-600/70">
                    Sıcaklık: {row.soil_temp_7_28}°C
                  </div>
                </td>

                {/* İşlemler Sütunu */}
                {renderActions && (
                  <td className="px-6 py-4 text-right">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {renderActions(row)}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={renderActions ? 7 : 6} className="px-6 py-10 text-center text-gray-400 italic">
                Gösterilecek veri bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;