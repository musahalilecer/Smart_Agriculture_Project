from api.entity.prediction import Prediction
from app.extensions import db
class PredictionRepository:
    @staticmethod
    def get_all_prediction():
        return Prediction.query.all()

    @staticmethod
    def get_by_prediction_id(id):
        return Prediction.query.filter_by(prediction_id=id).all()