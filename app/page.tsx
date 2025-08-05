"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, User, GraduationCap, BookOpen, Star } from "lucide-react"

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState<"teacher" | "student" | null>(null)
  const [name, setName] = useState("")

  const handleLogin = () => {
    if (name.trim() && selectedRole) {
      localStorage.setItem("userType", selectedRole)
      localStorage.setItem("userName", name)

      if (selectedRole === "teacher") {
        window.location.href = "/teacher"
      } else {
        window.location.href = "/student"
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <Calculator className="h-16 w-16 text-blue-600" />
              <div className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1">
                <Star className="h-4 w-4 text-yellow-800" />
              </div>
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">MathTutor</h1>
            <p className="text-lg text-gray-600">Plataforma de Matemática Personalizada</p>
            <p className="text-sm text-gray-500">Aprenda matemática de forma divertida e interativa</p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Bem-vindo!</CardTitle>
            <CardDescription>Escolha seu perfil para começar a jornada</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Nome */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-base font-medium">
                Como você gostaria de ser chamado?
              </Label>
              <Input
                id="name"
                placeholder="Digite seu nome..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 text-base"
              />
            </div>

            {/* Seleção de Papel */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Selecione seu perfil:</Label>
              <div className="grid grid-cols-1 gap-3">
                {/* Professor */}
                <div
                  className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 ${
                    selectedRole === "teacher"
                      ? "border-blue-500 bg-blue-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-25"
                  }`}
                  onClick={() => setSelectedRole("teacher")}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`rounded-full p-3 ${selectedRole === "teacher" ? "bg-blue-100" : "bg-gray-100"}`}>
                      <GraduationCap
                        className={`h-6 w-6 ${selectedRole === "teacher" ? "text-blue-600" : "text-gray-600"}`}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Professor</h3>
                      <p className="text-sm text-gray-600">Crie exercícios, listas e acompanhe o progresso</p>
                    </div>
                    {selectedRole === "teacher" && (
                      <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-white"></div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Estudante */}
                <div
                  className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 ${
                    selectedRole === "student"
                      ? "border-purple-500 bg-purple-50 shadow-md"
                      : "border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-25"
                  }`}
                  onClick={() => setSelectedRole("student")}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`rounded-full p-3 ${selectedRole === "student" ? "bg-purple-100" : "bg-gray-100"}`}>
                      <User className={`h-6 w-6 ${selectedRole === "student" ? "text-purple-600" : "text-gray-600"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">Estudante</h3>
                      <p className="text-sm text-gray-600">Resolva exercícios, ganhe pontos e aprenda</p>
                    </div>
                    {selectedRole === "student" && (
                      <div className="h-5 w-5 rounded-full bg-purple-500 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-white"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Botão de Login */}
            <Button
              onClick={handleLogin}
              disabled={!name.trim() || !selectedRole}
              className="w-full h-12 text-base font-medium"
              size="lg"
            >
              {selectedRole === "teacher" && (
                <>
                  <BookOpen className="h-5 w-5 mr-2" />
                  Entrar como Professor
                </>
              )}
              {selectedRole === "student" && (
                <>
                  <Star className="h-5 w-5 mr-2" />
                  Entrar como Estudante
                </>
              )}
              {!selectedRole && "Selecione um perfil"}
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-500">Criado especialmente para aulas particulares de matemática</p>
          <div className="flex justify-center space-x-4 text-xs text-gray-400">
            <span>✨ Exercícios Personalizados</span>
            <span>🏆 Sistema de Pontos</span>
            <span>📊 Acompanhamento Detalhado</span>
          </div>
        </div>
      </div>
    </div>
  )
}
