// model/ObservationModel.js



// model/ObservationModel.js
class ObservationModel {
  constructor(data = {}) {
    // Tüm alanları düz (flat) yapıda tutuyoruz ki Form ile tam eşleşsin
    this.city_id = data.city_id || "";
    this.region_id = data.region_id || "";
    this.crop_id = data.crop_id || "";
    this.year = data.year || 2026;
    this.latitude = data.latitude || "";
    this.longitude = data.longitude || "";
    this.t2m = data.t2m || "";
    this.t2m_max = data.t2m_max || "";
    this.t2m_min = data.t2m_min || "";
    this.rh2m = data.rh2m || "";
    this.ws2m = data.ws2m || "";
    this.prectotcorr = data.prectotcorr || "";
    this.allsky_sfc_sw_dwn = data.allsky_sfc_sw_dwn || "";
    this.soil_temp_0_7 = data.soil_temp_0_7 || "";
    this.soil_temp_7_28 = data.soil_temp_7_28 || "";
    this.soil_moisture_0_7 = data.soil_moisture_0_7 || "";
    this.soil_moisture_7_28 = data.soil_moisture_7_28 || "";
  }

  static fromJson(json) {
    // Backend'den gelen json: {id: 3, name: 'Istanbul', region_id: 1}
    return new ObservationModel({
      city_id: json.city_id,
      region_id: json.region_id,
      crop_id: json.crop_id,
      year: json.year,
      latitude: json.latitude,
      longitude: json.longitude,
      t2m: json.t2m,
      t2m_max: json.t2m_max,
      t2m_min: json.t2m_min,
      rh2m: json.rh2m,
      ws2m: json.ws2m,
      prectotcorr: json.prectotcorr,
      allsky_sfc_sw_dwn: json.allsky_sfc_sw_dwn,
      soil_temp_0_7: json.soil_temp_0_7,
      soil_temp_7_28: json.soil_temp_7_28,
      soil_moisture_0_7: json.soil_moisture_0_7,
      soil_moisture_7_28: json.soil_moisture_7_28,
    });
  }


  static toApiPayload(model) {
    // Backend'in beklediği format (Sayısal dönüşümler burada yapılır)
    return {
      city_id: parseInt(model.city_id) || 0,
      region_id: parseInt(model.region_id) || 0,
      crop_id: parseInt(model.crop_id) || 0,
      year: parseInt(model.year) || 0,
      latitude: parseFloat(model.latitude) || 0.0,
      longitude: parseFloat(model.longitude) || 0.0,
      t2m: parseFloat(model.t2m) || 0.0,
      t2m_max: parseFloat(model.t2m_max) || 0.0,
      t2m_min: parseFloat(model.t2m_min) || 0.0,
      rh2m: parseFloat(model.rh2m) || 0.0,
      ws2m: parseFloat(model.ws2m) || 0.0,
      prectotcorr: parseFloat(model.prectotcorr) || 0.0,
      allsky_sfc_sw_dwn: parseFloat(model.allsky_sfc_sw_dwn) || 0.0,
      soil_temp_0_7: parseFloat(model.soil_temp_0_7) || 0.0,
      soil_temp_7_28: parseFloat(model.soil_temp_7_28) || 0.0,
      soil_moisture_0_7: parseFloat(model.soil_moisture_0_7) || 0.0,
      soil_moisture_7_28: parseFloat(model.soil_moisture_7_28) || 0.0
    };
  }
}




// class ObservationModel {
//   constructor(data = {}) {
//     this.id = data.id;
//     this.city_id = data.city_id;
//     this.region_id = data.region_id;
//     this.crop_id = data.crop_id;
//     this.year = data.year;
    
//     // UI'da kolay kullanmak için gruplu tutuyoruz
//     this.location = data.location || { lat: 0, lng: 0 };
//     this.weather = data.weather || { 
//       temp: 0, temp_max: 0, temp_min: 0, humidity: 0, rain: 0, wind_speed: 0, solar: 0 
//     };
//     this.soil = data.soil || { 
//       temp: 0, temp_deep: 0, moisture: 0, moisture_deep: 0 
//     };
//   }

//   // API'den gelen veriyi (to_dict yapısı) karşılamak için
//   static fromJson(json) {
//     return new ObservationModel({
//       id: json.id,
//       city_id: json.city_id,
//       region_id: json.region_id,
//       crop_id: json.crop_id,
//       year: json.year,
//       location: { lat: json.latitude || 0, lng: json.longitude || 0 },
//       weather: json.weather || {}, // Backend'in to_dict'inden gelen gruplu veri
//       soil: json.soil || {}        // Backend'in to_dict'inden gelen gruplu veri
//     });
//   }

//   // --- KRİTİK NOKTA: Backend Entity'sine Uygun Hale Getirme ---
//   static toApiPayload(data) {
//     // Yardımcı fonksiyon: Veri ya direkt data içindedir ya da ilgili alt objenin içindedir.
//     // Bu sayede formdan "t2m" olarak gelse de, modelden "weather.temp" olarak gelse de çalışır.
//     return {
//       // Ana Kimlik Bilgileri
//       city_id: Number(data.city_id) || 0,
//       region_id: Number(data.region_id) || 0,
//       crop_id: Number(data.crop_id) || 0,
//       year: Number(data.year) || new Date().getFullYear(),

//       // Konum Bilgileri
//       // Not: latitude formdan gelirse data.latitude, modelden gelirse data.location.lat olur
//       latitude: Number(data.latitude ?? data.location?.lat ?? 0),
//       longitude: Number(data.longitude ?? data.location?.lng ?? 0),

//       // Hava Durumu Verileri
//       t2m: Number(data.t2m ?? data.weather?.temp ?? 0),
//       t2m_max: Number(data.t2m_max ?? data.weather?.temp_max ?? 0),
//       t2m_min: Number(data.t2m_min ?? data.weather?.temp_min ?? 0),
//       rh2m: Number(data.rh2m ?? data.weather?.humidity ?? 0),
//       prectotcorr: Number(data.prectotcorr ?? data.weather?.rain ?? 0),
//       ws2m: Number(data.ws2m ?? data.weather?.wind_speed ?? 0),
//       allsky_sfc_sw_dwn: Number(data.allsky_sfc_sw_dwn ?? data.weather?.solar ?? 0),

//       // Toprak Verileri
//       soil_temp_0_7: Number(data.soil_temp_0_7 ?? data.soil?.temp ?? 0),
//       soil_temp_7_28: Number(data.soil_temp_7_28 ?? data.soil?.temp_deep ?? 0),
//       soil_moisture_0_7: Number(data.soil_moisture_0_7 ?? data.soil?.moisture ?? 0),
//       soil_moisture_7_28: Number(data.soil_moisture_7_28 ?? data.soil?.moisture_deep ?? 0)
//     };
//   }
// }


// class ObservationModel {
//   constructor(data) {
//     // ID ve İsim Bilgileri (Senin istediğin Attribute yapısı)
//     this.id = data.id;
//     this.city_id = data.city_id;
//     this.region_id = data.region_id;
//     this.crop_id = data.crop_id;
    
//     this.city = data.city;
//     this.region = data.region;
//     this.crop = data.crop;

//     this.year = data.year;
//     this.location = data.location || { lat: 0, lng: 0 };
//   //  this.location = { lat: data.latitude, lng: data.longitude };
    
//     // Gruplandırılmış Veriler
//     this.weather = data.weather;
//     this.soil = data.soil;
//   }

// static fromJson(json) {
//     // fromJson artık constructor'a tek bir paket (obje) gönderiyor
//     return new ObservationModel({
//       id: json.id,
//       city_id: json.city_id,
//       region_id: json.region_id,
//       crop_id: json.crop_id,
      
//       // İsimler doğrudan json kökünden veya ID'den geliyor
//       city: json.city || `Şehir #${json.city_id}`,
//       region: json.region || `Bölge #${json.region_id}`,
//       crop: json.crop || `Ürün #${json.crop_id}`,
      
//       year: json.year || 0,
//       location: { 
//         lat: json.latitude ?? 0, 
//         lng: json.longitude ?? 0 
//       },
      
//       weather: {
//         temp: json.t2m ?? 0,
//         temp_max: json.t2m_max ?? 0,
//         temp_min: json.t2m_min ?? 0,
//         humidity: json.rh2m ?? 0,
//         wind_speed: json.ws2m ?? 0,
//         rain: json.prectotcorr ?? 0,
//         solar: json.allsky_sfc_sw_dwn ?? 0
//       },
      
//       soil: {
//         temp_shallow: json.soil_temp_0_7 ?? 0,
//         temp_deep: json.soil_temp_7_28 ?? 0,
//         moisture_shallow: json.soil_moisture_0_7 ?? 0,
//         moisture_deep: json.soil_moisture_7_28 ?? 0
//       }
//     });
//   }
// }

/*
  static fromJson(json) {
    return new ObservationModel({
      id: json.id,
      city_id: json.city_id,
      region_id: json.region_id,
      crop_id: json.crop_id,
      city: json.city || "Bilinmeyen Şehir",
      region: json.region || "Bilinmeyen Bölge",
      crop: json.crop || "Bilinmeyen Ürün",
      year: json.year || 0,
      latitude: json.latitude || 0,
      longitude: json.longitude || 0,
      weather: {
        temp: json.t2m ?? 0,
        temp_max: json.t2m_max ?? 0,
        temp_min: json.t2m_min ?? 0,
        humidity: json.rh2m ?? 0,
        wind_speed: json.ws2m ?? 0,
        rain: json.prectotcorr ?? 0,
        solar: json.allsky_sfc_sw_dwn ?? 0
      },
      soil: {
        temp_shallow: json.soil_temp_0_7 ?? 0,
        temp_deep: json.soil_temp_7_28 ?? 0,
        moisture_shallow: json.soil_moisture_0_7 ?? 0,
        moisture_deep: json.soil_moisture_7_28 ?? 0
      }
    });
  }
   */ 
//}


export default ObservationModel;

// class ObservationModel {
//   constructor(data) {
//     this.id = data.id;
//     this.city_id = data.city_id;
//     this.region_id = data.region_id;
//     this.crop_id = data.crop_id;
    
//     this.city = data.city;
//     this.region = data.region;
//     this.crop = data.crop;

//     this.year = data.year;
//     this.location = { lat: data.latitude, lng: data.longitude };
    
//     // Gruplandırılmış Veriler
//     this.weather = data.weather;
//     this.soil = data.soil
//   }

//   static fromJson(json, cityList = [], cropList = []) {
//     // Konsol çıktındaki anahtar isimleriyle birebir eşleşme:
//     const cityName = cityList.find((c) => c.id === json.city_id)?.name;
//     const cropName = cropList.find((c) => c.id === json.crop_id)?.name;
//     return new ObservationModel(
//       cityName || `Şehir ID: ${json.city_id}`,
//       cropName || `Ürün ID: ${json.crop_id}`,
//     //  json.city || `Şehir ID: ${json.city_id}`, // Eğer isim gelmiyorsa ID yazdırır
//     //  json.crop || `Ürün ID: ${json.crop_id}`,
//       json.year || 0,
//       {
//         temp: json.t2m ?? 0,
//         temp_max: json.t2m_max ?? 0,
//         temp_min: json.t2m_min ?? 0,
//         humidity: json.rh2m ?? 0,
//         rain: json.prectotcorr ?? 0,
//         wind_speed: json.ws2m ?? 0,
//         solar: json.allsky_sfc_sw_dwn ?? 0,
//       },
//       {
//         temp_shallow: json.soil_temp_0_7 ?? 0,
//         temp_deep: json.soil_temp_7_28 ?? 0,
//         moisture_shallow: json.soil_moisture_0_7 ?? 0,
//         moisture_deep: json.soil_moisture_7_28 ?? 0,
//       },
//       {
//         lat: json.latitude ?? 0,
//         lng: json.longitude ?? 0,
//       },
//     );
//   }
// }

// export default ObservationModel;
