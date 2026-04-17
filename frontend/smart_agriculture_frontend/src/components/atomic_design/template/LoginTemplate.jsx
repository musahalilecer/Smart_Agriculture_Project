import React, { use } from "react";
import LoginForm from "../organism/LoginForm";
import Button from "../atom/Button";
import Text from "../atom/Text";

const LoginTemplate = ({onClick}) => {
  return (
    <div className="w-full max-w-lg p-12 mx-auto border rounded-lg shadow-lg bg-white">
      <div>
        <h2 className="text-gray-900 text-3xl text-center mb-6 font-semibold">
          Welcome Back
        </h2>
      </div>
      <div>
        <LoginForm />
      </div>
      <div>
        <Button childeren={"Login"} className="w-full mt-4 h-10 bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg cursor-pointer">
          Login
        </Button>
        <Text className="text-center mt-4 text-gray-600">
          Don't have an account? <a href="#" className="text-blue-500 hover:underline" onClick={onClick}>Sign Up</a>
        </Text>
      </div>
    </div>
  );
};

export default LoginTemplate;
