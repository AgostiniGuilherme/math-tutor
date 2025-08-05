"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Play, CheckCircle, Clock, Trophy } from "lucide-react"
import { ListExerciseView } from "./list-exercise-view"

interface Question {
  id: string
  question: string
  answer: string
  hint?: string
  points: number
}

interface ExerciseList {
  id: string
  title: string
  description: string
  instructions: string
  questions: Question[]
  createdAt: number
}

interface ListProgress {
  listId: string
  completedQuestions: string[]
  correctAnswers: string[]
  attempts: { [questionId: string]: number }
  startedAt: number
  completedAt?: number
}

export function StudentListView() {
  const [lists, setLists] = useState<ExerciseList[]>([])
  const [selectedList, setSelectedList] = useState<ExerciseList | null>(null)
  const [listProgress, setListProgress] = useState<{ [listId: string]: ListProgress }>({})

  useEffect(() => {
    const savedLists = localStorage.getItem("exerciseLists")
    if (savedLists) {
      setLists(JSON.parse(savedLists))
    }

    const savedProgress = localStorage.getItem("listProgress")
    if (savedProgress) {
      setListProgress(JSON.parse(savedProgress))
    }
  }, [])

  const getListStats = (list: ExerciseList) => {
    const progress = listProgress[list.id]
    if (!progress) {
      return {
        completed: 0,
        correct: 0,
        total: list.questions.length,
        percentage: 0,
        totalPoints: list.questions.reduce((sum, q) => sum + q.points, 0),
        earnedPoints: 0,
      }
    }

    const earnedPoints = progress.correctAnswers.reduce((sum, questionId) => {
      const question = list.questions.find((q) => q.id === questionId)
      return sum + (question?.points || 0)
    }, 0)

    return {
      completed: progress.completedQuestions.length,
      correct: progress.correctAnswers.length,
      total: list.questions.length,
      percentage: (progress.completedQuestions.length / list.questions.length) * 100,
      totalPoints: list.questions.reduce((sum, q) => sum + q.points, 0),
      earnedPoints,
    }
  }

  const startList = (list: ExerciseList) => {
    if (!listProgress[list.id]) {
      const newProgress: ListProgress = {
        listId: list.id,
        completedQuestions: [],
        correctAnswers: [],
        attempts: {},
        startedAt: Date.now(),
      }
      const updatedProgress = { ...listProgress, [list.id]: newProgress }
      setListProgress(updatedProgress)
      localStorage.setItem("listProgress", JSON.stringify(updatedProgress))
    }
    setSelectedList(list)
  }

  const handleBackToLists = () => {
    setSelectedList(null)
    // Recarregar progresso
    const savedProgress = localStorage.getItem("listProgress")
    if (savedProgress) {
      setListProgress(JSON.parse(savedProgress))
    }
  }

  if (selectedList) {
    return <ListExerciseView list={selectedList} onBack={handleBackToLists} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Listas de Exercícios</h2>
        <p className="text-gray-600">Resolva listas completas e ganhe mais pontos! 📝</p>
      </div>

      <div className="grid gap-6">
        {lists.map((list) => {
          const stats = getListStats(list)
          const isCompleted = stats.completed === stats.total
          const isStarted = stats.completed > 0

          return (
            <Card key={list.id} className="relative">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <span>{list.title}</span>
                      {isCompleted && <CheckCircle className="h-5 w-5 text-green-600" />}
                    </CardTitle>
                    <CardDescription>{list.description}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{list.questions.length} questões</Badge>
                    <Badge variant="outline" className="flex items-center space-x-1">
                      <Trophy className="h-3 w-3" />
                      <span>{stats.totalPoints} pts</span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Instruções:</strong> {list.instructions}
                  </p>
                </div>

                {isStarted && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Progresso</span>
                      <span className="font-medium">
                        {stats.completed}/{stats.total} questões ({stats.percentage.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${stats.percentage}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-green-600">{stats.correct} corretas</span>
                      <span className="text-blue-600">{stats.earnedPoints} pontos ganhos</span>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>Criada em {new Date(list.createdAt).toLocaleDateString()}</span>
                  </div>
                  <Button onClick={() => startList(list)} className="flex items-center space-x-2">
                    <Play className="h-4 w-4" />
                    <span>{isStarted ? (isCompleted ? "Revisar" : "Continuar") : "Começar"}</span>
                  </Button>
                </div>

                {isCompleted && (
                  <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-green-800 font-medium">Lista Concluída! 🎉</span>
                    </div>
                    <p className="text-green-700 text-sm mt-1">
                      Você acertou {stats.correct} de {stats.total} questões e ganhou {stats.earnedPoints} pontos!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}

        {lists.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Nenhuma lista disponível ainda.</p>
              <p className="text-sm text-gray-400">Aguarde seu professor criar listas de exercícios!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
