from pydantic import BaseModel
from typing import Optional

class ObservationSchema(BaseModel):
    latitude: float
    longitude: float
    t2m: float
    t2m_max: float
    t2m_min: float
    rh2m: float
    prectotcorr: float
    ws2m: float
    allsky_sfc_sw_dwn: float
    soil_temp_0_7: Optional[float] = None
    soil_temp_7_28: Optional[float] = None
    soil_moisture_0_7: Optional[float] = None
    soil_moisture_7_28: Optional[float] = None


# latitude = db.Column(db.Float)
#     longitude = db.Column(db.Float)
#     year = db.Column(db.Integer)
#
#     # Hava Durumu (CSV: T2M, RH2M, PRECTOTCORR, WS2M, ALLSKY)
#     t2m = db.Column(db.Float)
#     t2m_max = db.Column(db.Float)
#     t2m_min = db.Column(db.Float)
#     rh2m = db.Column(db.Float)
#     prectotcorr = db.Column(db.Float)
#     ws2m = db.Column(db.Float)
#     allsky_sfc_sw_dwn = db.Column(db.Float)
#
#     # Toprak Verileri (CSV: soil_temperature/moisture 0-7 ve 7-28)
#     soil_temp_0_7 = db.Column(db.Float, nullable=True)
#     soil_temp_7_28 = db.Column(db.Float, nullable=True)
#     soil_moisture_0_7 = db.Column(db.Float, nullable=True)
#     soil_moisture_7_28 = db.Column(db.Float, nullable=True)