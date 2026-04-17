from pydantic import BaseModel


class PredictionSchema(BaseModel):
    input_temperature: float
    input_humidity: float
    input_soil_moisture: float
    input_ph: float = None  # Toprak pH (ML için kritik)
    input_nitrogen: float = None  # Azot

    confidence_score: float  # Verimlilik skoru

    # input_temperature = db.Column(db.Float)
    # input_humidity = db.Column(db.Float)
    # input_soil_moisture = db.Column(db.Float)
    # input_ph = db.Column(db.Float, nullable=True)  # Toprak pH (ML için kritik)
    # input_nitrogen = db.Column(db.Float, nullable=True)  # Azot
    #
    # # ML Sonuçları
    # predicted_crop_id = db.Column(db.Integer, db.ForeignKey('crops.id'))
    # confidence_score = db.Column(db.Float)  # Verimlilik skoru