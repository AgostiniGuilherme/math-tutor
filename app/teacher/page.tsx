"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, FileText, BarChart3, Home, LogOut } from "lucide-react"
import { ExerciseManager } from "@/components/teacher/exercise-manager"
import { SummaryManager } from "@/components/teacher/summary-manager"
import { StudentProgress } from "@/components/teacher/student-progress"
import { ListManager } from "@/components/teacher/list-manager"

export default function TeacherDashboard() {
  const [userName, setUserName] = useState("")

  useEffect(() => {
    // Verificar se está logado como professor
    const userType = localStorage.getItem("userType")
    const userName = localStorage.getItem("userName")

    if (!userType || !userName) {
      window.location.href = "/"
      return
    }

    if (userType !== "teacher") {
      alert("Acesso negado! Esta área é apenas para professores.")
      window.location.href = "/"
      return
    }

    setUserName(userName)
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Dashboard do Professor</h1>
                <p className="text-sm text-gray-500">Bem-vindo, {userName}!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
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
              <FileText className="h-4 w-4" />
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
            <TabsTrigger value="progress" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Progresso</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="exercises">
            <ExerciseManager />
          </TabsContent>

          <TabsContent value="lists">
            <ListManager />
          </TabsContent>

          <TabsContent value="summaries">
            <SummaryManager />
          </TabsContent>

          <TabsContent value="progress">
            <StudentProgress />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
