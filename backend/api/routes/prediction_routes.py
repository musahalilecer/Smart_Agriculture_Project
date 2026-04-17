from api.controller.prediction_controller import PredictionController
from flask import Blueprint

from api.routes.observation_routes import blueprint

blueprint = Blueprint('prediction', __name__)
controller = PredictionController()

@blueprint.get("/prediction/all")
def get_all_prediction():
    return controller.get_all_prediction()

@blueprint.get("/prediction/<int:id>")
def get_prediction_by_id(id):
    return controller.get_prediction_by_id(id)

@blueprint.post("/prediction/predict")
def add_prediction(input_data):
    return controller.predict(input_data)