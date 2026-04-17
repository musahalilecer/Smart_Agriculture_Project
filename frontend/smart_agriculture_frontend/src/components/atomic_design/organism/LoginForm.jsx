import React, { useState } from 'react';
import FormField from '../modelcule/FormField';
import Button from '../atom/Button';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add login logic here (e.g., API call)
    console.log('Form Submitted', formData);
    alert(`Logging in with Email: ${formData.email}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <FormField
        id="email"
        name="email"
        label="E-Mail"
        placeholder="ornek@mail.com"
        value={formData.email}
        onChange={handleChange}
      />
      <FormField
        id="password"
        name="password"
        label="Password"
        type="password"
        placeholder="••••••••"
        value={formData.password}
        onChange={handleChange}
      />
    </form>
  );
};

export default LoginForm;