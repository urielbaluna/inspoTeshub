import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Eye, EyeOff, Mail, Lock, User, CreditCard, Users } from 'lucide-react';

export function LoginScreen({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    matricula: '',
    nombre: '',
    apellidos: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular login exitoso
    onLogin({
      id: '1',
      nombre: formData.nombre || 'Uriel',
      apellidos: formData.apellidos || 'Barrera Luna',
      email: formData.email || 'uriel_bl@itsech.edu.mx',
      matricula: formData.matricula || '202124003',
      rol: 'Estudiante'
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-1">
            <span className="text-gray-800 text-3xl">tes</span>
            <span className="bg-green-500 text-white px-2 py-1 rounded text-3xl">hub</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="MATRÍCULA"
                  className="pl-10 bg-gray-200 border-0 h-12"
                  value={formData.matricula}
                  onChange={(e) => handleInputChange('matricula', e.target.value)}
                />
              </div>

              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="NOMBRE"
                  className="pl-10 bg-gray-200 border-0 h-12"
                  value={formData.nombre}
                  onChange={(e) => handleInputChange('nombre', e.target.value)}
                />
              </div>

              <div className="relative">
                <Users className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="APELLIDOS"
                  className="pl-10 bg-gray-200 border-0 h-12"
                  value={formData.apellidos}
                  onChange={(e) => handleInputChange('apellidos', e.target.value)}
                />
              </div>
            </>
          )}

          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              type="email"
              placeholder="CORREO ELECTRÓNICO"
              className="pl-10 bg-gray-200 border-0 h-12"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="CONTRASEÑA"
              className="pl-10 pr-10 bg-gray-200 border-0 h-12"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-green-500 hover:bg-green-600 text-white h-12 rounded-lg"
          >
            {isLogin ? 'ACCEDER' : 'CREAR'}
          </Button>
        </form>

        {/* Toggle between login and register */}
        <div className="text-center mt-6 space-y-2">
          {isLogin && (
            <button className="text-gray-600 underline text-sm">
              ¿Olvidaste tu contraseña?
            </button>
          )}
          <div>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-gray-600 underline text-sm"
            >
              {isLogin ? 'Crear cuenta nueva' : 'Ya tengo una cuenta'}
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}