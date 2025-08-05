"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Trophy, Target, Clock } from "lucide-react"

interface Exercise {
  id: string
  title: string
  difficulty: "facil" | "medio" | "dificil"
  topic: string
  points: number
}

interface StudentAnswer {
  exerciseId: string
  answer: string
  isCorrect: boolean
  timestamp: number
}

export function StudentProgress() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [studentAnswers, setStudentAnswers] = useState<StudentAnswer[]>([])

  useEffect(() => {
    const savedExercises = localStorage.getItem("exercises")
    if (savedExercises) {
      setExercises(JSON.parse(savedExercises))
    }

    const savedAnswers = localStorage.getItem("studentAnswers")
    if (savedAnswers) {
      setStudentAnswers(JSON.parse(savedAnswers))
    }
  }, [])

  const getStats = () => {
    const totalExercises = exercises.length
    const answeredExercises = studentAnswers.length
    const correctAnswers = studentAnswers.filter((a) => a.isCorrect).length
    const totalPoints = studentAnswers
      .filter((a) => a.isCorrect)
      .reduce((sum, answer) => {
        const exercise = exercises.find((e) => e.id === answer.exerciseId)
        return sum + (exercise?.points || 0)
      }, 0)

    const accuracyRate = answeredExercises > 0 ? (correctAnswers / answeredExercises) * 100 : 0
    const completionRate = totalExercises > 0 ? (answeredExercises / totalExercises) * 100 : 0

    return {
      totalExercises,
      answeredExercises,
      correctAnswers,
      totalPoints,
      accuracyRate,
      completionRate,
    }
  }

  const getTopicStats = () => {
    const topicMap = new Map()

    exercises.forEach((exercise) => {
      if (!topicMap.has(exercise.topic)) {
        topicMap.set(exercise.topic, {
          total: 0,
          answered: 0,
          correct: 0,
          points: 0,
        })
      }

      const stats = topicMap.get(exercise.topic)
      stats.total++

      const answer = studentAnswers.find((a) => a.exerciseId === exercise.id)
      if (answer) {
        stats.answered++
        if (answer.isCorrect) {
          stats.correct++
          stats.points += exercise.points
        }
      }
    })

    return Array.from(topicMap.entries()).map(([topic, stats]) => ({
      topic,
      ...stats,
      accuracy: stats.answered > 0 ? (stats.correct / stats.answered) * 100 : 0,
    }))
  }

  const getRecentActivity = () => {
    return studentAnswers
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 5)
      .map((answer) => {
        const exercise = exercises.find((e) => e.id === answer.exerciseId)
        return {
          ...answer,
          exercise,
        }
      })
  }

  const stats = getStats()
  const topicStats = getTopicStats()
  const recentActivity = getRecentActivity()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Progresso do Aluno</h2>
        <p className="text-gray-600">Acompanhe o desempenho e evolução</p>
      </div>

      {/* Cards de estatísticas gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Pontos</CardTitle>
            <Trophy className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.totalPoints}</div>
            <p className="text-xs text-muted-foreground">{stats.correctAnswers} exercícios corretos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.accuracyRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.correctAnswers} de {stats.answeredExercises} exercícios
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progresso</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.completionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {stats.answeredExercises} de {stats.totalExercises} exercícios
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Atividade</CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{recentActivity.length}</div>
            <p className="text-xs text-muted-foreground">exercícios recentes</p>
          </CardContent>
        </Card>
      </div>

      {/* Progresso por tópico */}
      <Card>
        <CardHeader>
          <CardTitle>Desempenho por Tópico</CardTitle>
          <CardDescription>Progresso detalhado em cada área de estudo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topicStats.map((topic) => (
              <div key={topic.topic} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{topic.topic}</Badge>
                    <span className="text-sm text-gray-600">
                      {topic.answered}/{topic.total} exercícios
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{topic.accuracy.toFixed(1)}% acerto</span>
                    <Badge variant="outline">{topic.points} pts</Badge>
                  </div>
                </div>
                <Progress value={topic.total > 0 ? (topic.answered / topic.total) * 100 : 0} className="h-2" />
              </div>
            ))}

            {topicStats.length === 0 && (
              <p className="text-center text-gray-500 py-4">Nenhum exercício respondido ainda</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Atividade recente */}
      <Card>
        <CardHeader>
          <CardTitle>Atividade Recente</CardTitle>
          <CardDescription>Últimos exercícios respondidos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.exerciseId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {activity.isCorrect ? (
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  ) : (
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                  <div>
                    <p className="font-medium text-sm">{activity.exercise?.title}</p>
                    <p className="text-xs text-gray-500">{new Date(activity.timestamp).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={activity.isCorrect ? "default" : "destructive"} className="text-xs">
                    {activity.isCorrect ? "Correto" : "Incorreto"}
                  </Badge>
                  {activity.isCorrect && activity.exercise && (
                    <Badge variant="outline" className="text-xs">
                      +{activity.exercise.points} pts
                    </Badge>
                  )}
                </div>
              </div>
            ))}

            {recentActivity.length === 0 && <p className="text-center text-gray-500 py-4">Nenhuma atividade recente</p>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
