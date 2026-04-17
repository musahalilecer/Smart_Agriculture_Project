from flask import Blueprint
from api.controller.auth_controller import AuthController

auth_bp = Blueprint('auth', __name__)
controller = AuthController()

@auth_bp.post("/register")
def register():
    return controller.register()

@auth_bp.post("/login")
def login():
    return controller.login()