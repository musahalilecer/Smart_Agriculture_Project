import axios from "axios";
import util from "../util/util";

// const BASE_URL = util.API_URL;

const BASE_URL = "http://127.0.0.1:5000/api";

export const cityService = {
  getAllCities: async () => {
    const response = await axios.get("${BASE_URL}/city/all");
    if (!response.ok) {
      throw new Error("Failed to fetch cities");
    }
    return response.data;
  },

  getCityById: async (id) => {
    const response = await axios.get("${BASE_URL}/city/${id}");
    if (!response) {
      throw new Error("Failed to fetch city");
    }
    return response.data;
  },

// getCityByRegionId: async (region_id) => {
//     try {
//         const response = await axios.get(`${BASE_URL}/city/region/${region_id}`);
        
//         console.log("API Yanıtı:", response.data.city);

//         // KONSOL ÇIKTINA GÖRE DOĞRU ANAHTAR: 'city'
//         if (response.data && response.data.city) {
//             return response.data.city || []; 
//         }

//         return []; 
//     } catch (error) {
//         console.error("Servis Hatası:", error);
//         return [];
//     }
// }

getCityByRegionId: async (region_id) => {
    try {
        const response = await axios.get(`${BASE_URL}/city/region/${region_id}`);
        
        // ÖNEMLİ: Backend {"city": [...]} döndüğü için .city diyoruz
        if (response.data && response.data.city) {
            return response.data.city; 
        }
        
        // Eğer veri direkt liste gelirse diye yedek:
        if (Array.isArray(response.data)) {
            return response.data;
        }

        return [];
    } catch (error) {
        console.error("API Hatası:", error);
        return [];
    }
}

};
