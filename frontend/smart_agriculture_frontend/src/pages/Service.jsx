import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { REGIONS_DATA } from "../features/map_model"; // Veri dosyasını import ediyoruz
import Map from "../components/atomic_design/template/Map";
import RegionCard from "../components/atomic_design/modelcule/RegionCard";
import { useState } from "react";

import { regionService } from "../api/RegionService";
import RegionModel from "../model/RegionModel";

const Service = () => {

  const [regions, setRegion] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchRegions = async () => {
      try {
        setLoading(true);
        const data = await regionService.getAllRegions();

        console.log("Backend'den gelen ham veri:", data); // <-- Bunu ekle ve Konsola bak (F12)

        // Eğer veri bir objenin içindeyse (örneğin data.regions), oraya erişmelisin:
        const regionsArray = Array.isArray(data) ? data : data.regions;

        if (regionsArray) {
          const regions = regionsArray.map((item) =>
            RegionModel.fromJson(item),
          );
          setRegion(regions);
        } else {
          console.error("Veri formatı beklenen dizi yapısında değil!", data);
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRegions();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  /*
    useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await userService.getAllUsers();
        setUsers(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
    */

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      {/* Başlık Alanı */}
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
          Türkiye Tarım Bölgeleri Analizi
        </h1>
        <p className="text-lg text-gray-600">
          Bölgelere tıklayarak ortalama iklim değerlerini ve optimum bitki
          türlerini görüntüleyin.
        </p>
      </header>

      {/* 1. Harita Alanı */}
      <div className="mb-12">
        <Map />
      </div>

      {/* 2. Kartlar Alanı */}
      <div className="id-cards-container">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">
          Bölgesel Hızlı Erişim
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* {cardData.map((region) => (
                        <RegionCard key={region.id} region={region} />
                    ))} */}
          {regions.map((item) => (
            <RegionCard key={item.id} region={item} onClick={
                () => {
                  navigate(`/service/${item.id}`);
                }
            } />
          ))}
        </div>
      </div>

      {/* Not: Orijinal görselde 7 bölge kartı görünüyor, ben burada 7 bölgenin hepsini döngüye soktum. 
               Grid yapısı sayesinde eklenen her kart düzgün bir şekilde yerleşecektir.
            */}
    </div>
  );
};

export default Service;
