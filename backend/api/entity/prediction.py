from app.extensions import db

class Prediction(db.Model):
    __tablename__ = 'predictions'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)

    # Giriş Parametreleri (Kullanıcının formdan doldurduğu değerler)
    input_temperature = db.Column(db.Float)
    input_humidity = db.Column(db.Float)
    input_soil_moisture = db.Column(db.Float)
    input_ph = db.Column(db.Float, nullable=True) # Toprak pH (ML için kritik)
    input_nitrogen = db.Column(db.Float, nullable=True) # Azot

    # ML Sonuçları
    predicted_crop_id = db.Column(db.Integer, db.ForeignKey('crops.id'))
    confidence_score = db.Column(db.Float) # Verimlilik skoru

    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

    def to_dict(self):
        return {
            "prediction_id": self.id,
            "recommended_crop": self.predicted_crop.name,
            "confidence": f"%{self.confidence_score * 100:.2f}",
            "date": self.created_at.strftime("%Y-%m-%d %H:%M")
        }