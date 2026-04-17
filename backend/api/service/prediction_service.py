from api.repository.prediction_repository import PredictionRepository
class PredictionService:
    def __init__(self):
        self.prediction = PredictionRepository()

    def get_all_prediction(self):
        return self.prediction.get_all_prediction()

    def get_prediction_by_id(self, id):
        try:
            id = int(id)
            if id <= 0:
                raise ValueError("ID must be a positive integer")
        except ValueError as e:
            raise ValueError(f"Invalid ID: {e}")
        return self.prediction.get_by_prediction_id(id)

    def add_prediction(self, prediction):
        return self.prediction.add(prediction)