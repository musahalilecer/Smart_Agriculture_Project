import React from "react";
import FormField from "../modelcule/FormField";

const RegisterForm = ({email, password, text, handleChange}) => {
  return (
    <form action="" className="flex flex-col gap-6">
      <FormField
        id="username"
        name="username"
        label="Username"
        placeholder="kullanici_adi"
        value={text}
        onChange={handleChange}
      />
      <FormField
        id="email"
        name="email"
        label="E-Mail"
        placeholder="ornek@mail.com"
        value={email}
        onChange={handleChange}
      />
      <FormField
        id="password"
        name="password"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={handleChange}
        />
    </form>
  );
};

export default RegisterForm;
