"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, PenTool, Trophy, Home, LogOut, Star, FileText } from "lucide-react"
import { ExerciseList } from "@/components/student/exercise-list"
import { StudentListView } from "@/components/student/student-list-view"
import { SummaryList } from "@/components/student/summary-list"
import { StudentStats } from "@/components/student/student-stats"

export default function StudentDashboard() {
  const [userName, setUserName] = useState("")
  const [totalPoints, setTotalPoints] = useState(0)

  useEffect(() => {
    // Verificar se está logado como estudante
    const userType = localStorage.getItem("userType")
    const userName = localStorage.getItem("userName")

    if (!userType || !userName) {
      window.location.href = "/"
      return
    }

    if (userType !== "student") {
      alert("Acesso negado! Esta área é apenas para estudantes.")
      window.location.href = "/"
      return
    }

    setUserName(userName)

    // Carregar pontos do localStorage
    const points = localStorage.getItem("studentPoints")
    if (points) {
      setTotalPoints(Number.parseInt(points))
    }
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Star className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Minha Área de Estudos</h1>
                <p className="text-sm text-gray-500">Olá, {userName}! 🎯</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-yellow-100 px-3 py-1 rounded-full">
                <Trophy className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800">{totalPoints} pontos</span>
              </div>
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/")}>
                <Home className="h-4 w-4 mr-2" />
                Início
              </Button>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="exercises" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="exercises" className="flex items-center space-x-2">
              <PenTool className="h-4 w-4" />
              <span>Exercícios</span>
            </TabsTrigger>
            <TabsTrigger value="lists" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Listas</span>
            </TabsTrigger>
            <TabsTrigger value="summaries" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Resumos</span>
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center space-x-2">
              <Trophy className="h-4 w-4" />
              <span>Meu Progresso</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="exercises">
            <ExerciseList />
          </TabsContent>

          <TabsContent value="lists">
            <StudentListView />
          </TabsContent>

          <TabsContent value="summaries">
            <SummaryList />
          </TabsContent>

          <TabsContent value="stats">
            <StudentStats />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
