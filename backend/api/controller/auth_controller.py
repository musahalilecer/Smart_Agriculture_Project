from flask import request
from api.schemas.auth_schema import LoginSchema, RegisterSchema
from api.service.auth_service import AuthService

class AuthController:
    def __init__(self):
        self.service = AuthService()

    def register(self):
        payload = request.get_json(silent=True) or {}

        try:
            data = RegisterSchema(**payload)
            user = self.service.register(data.email, data.password)
            return {"message": "User registered successfully", "user": {"id": user.id, "email": user.email}}, 201
        except ValueError as e:
            return {"error": str(e)}, 400
        except Exception as e:
            return {"error": "An error occurred during registration"}, 500

    def login(self):
        payload = request.get_json(silent=True) or {}

        try:
            data = LoginSchema(**payload)
            user, token = self.service.login(data.email, data.password)
            return {"message": "Login successful", "user": {"id": user.id, "email": user.email}, "token": token}, 200
        except ValueError as e:
            return {"error": str(e)}, 400
        except Exception as e:
            return {"error": "An error occurred during login"}, 500