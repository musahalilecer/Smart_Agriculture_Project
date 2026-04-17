import React from 'react'
import RegisterForm from '../organism/RegisterForm'
import Button from '../atom/Button'

const RegisterTemplate = () => {
  return (
    <div className="w-full max-w-lg p-12 mx-auto border rounded-lg shadow-lg bg-white">
        <div className='mb-6'>
            <div className='text-center'>
                <h2 className='text-gray-900 text-3xl'>Register Page</h2>
            </div>
            <div className='mt-4'>
                <RegisterForm />
            </div>
        </div>
        <div>
            <Button childeren={"Register"} className="w-full mt-4 h-10 bg-green-500 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg cursor-pointer">
                Register
            </Button>
        </div>
    </div>
  )
}

export default RegisterTemplate