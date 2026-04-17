from api.service.prediction_service import PredictionService
from api.schemas.prediction_schema import PredictionSchema
class PredictionController:
    def __init__(self):
        self.prediction_service = PredictionService()

    def predict(self, input_data):
        if not self._validate_input(input_data):
            return {"error": "Invalid input data"}, 400

        try:
            prediction = self.prediction_service.predict(input_data)
            schema = PredictionSchema(many=True)
            return {"prediction": schema.dump(prediction) }, 200
        except Exception as e:
            return {"error": str(e)}, 500

    def _validate_input(self, input_data):
        if "feature1" not in input_data or "feature2" not in input_data:
            return False
        if not isinstance(input_data["feature1"], (int, float)) or not isinstance(input_data["feature2"], (int, float)):
            return False
        return True