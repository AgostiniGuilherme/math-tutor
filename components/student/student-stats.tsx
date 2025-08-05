"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Star, TrendingUp, Award, Zap } from "lucide-react"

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

export function StudentStats() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [studentAnswers, setStudentAnswers] = useState<StudentAnswer[]>([])
  const [totalPoints, setTotalPoints] = useState(0)

  useEffect(() => {
    const savedExercises = localStorage.getItem("exercises")
    if (savedExercises) {
      setExercises(JSON.parse(savedExercises))
    }

    const savedAnswers = localStorage.getItem("studentAnswers")
    if (savedAnswers) {
      setStudentAnswers(JSON.parse(savedAnswers))
    }

    const points = localStorage.getItem("studentPoints")
    if (points) {
      setTotalPoints(Number.parseInt(points))
    }
  }, [])

  const getStats = () => {
    const totalExercises = exercises.length
    const answeredExercises = studentAnswers.length
    const correctAnswers = studentAnswers.filter((a) => a.isCorrect).length

    const accuracyRate = answeredExercises > 0 ? (correctAnswers / answeredExercises) * 100 : 0
    const completionRate = totalExercises > 0 ? (answeredExercises / totalExercises) * 100 : 0

    return {
      totalExercises,
      answeredExercises,
      correctAnswers,
      accuracyRate,
      completionRate,
    }
  }

  const getTopicProgress = () => {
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
      progress: stats.total > 0 ? (stats.answered / stats.total) * 100 : 0,
    }))
  }

  const getAchievements = () => {
    const achievements = []
    const stats = getStats()

    if (stats.correctAnswers >= 1) {
      achievements.push({
        title: "Primeiro Acerto!",
        description: "Respondeu o primeiro exercício corretamente",
        icon: "🎯",
        color: "bg-green-100 text-green-800",
      })
    }

    if (stats.correctAnswers >= 5) {
      achievements.push({
        title: "Em Ritmo!",
        description: "5 exercícios corretos",
        icon: "🔥",
        color: "bg-orange-100 text-orange-800",
      })
    }

    if (stats.correctAnswers >= 10) {
      achievements.push({
        title: "Matemático!",
        description: "10 exercícios corretos",
        icon: "🧮",
        color: "bg-blue-100 text-blue-800",
      })
    }

    if (stats.accuracyRate >= 80) {
      achievements.push({
        title: "Precisão!",
        description: "Mais de 80% de acerto",
        icon: "🎪",
        color: "bg-purple-100 text-purple-800",
      })
    }

    if (totalPoints >= 100) {
      achievements.push({
        title: "Centurião!",
        description: "100 pontos conquistados",
        icon: "💯",
        color: "bg-yellow-100 text-yellow-800",
      })
    }

    return achievements
  }

  const stats = getStats()
  const topicProgress = getTopicProgress()
  const achievements = getAchievements()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Meu Progresso</h2>
        <p className="text-gray-600">Veja como você está indo! 🚀</p>
      </div>

      {/* Cards principais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meus Pontos</CardTitle>
            <Trophy className="h-5 w-5 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-700">{totalPoints}</div>
            <p className="text-xs text-yellow-600">Continue assim! 🏆</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Acerto</CardTitle>
            <Target className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">{stats.accuracyRate.toFixed(0)}%</div>
            <p className="text-xs text-green-600">
              {stats.correctAnswers} de {stats.answeredExercises} corretos
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Progresso Geral</CardTitle>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-700">{stats.completionRate.toFixed(0)}%</div>
            <p className="text-xs text-blue-600">
              {stats.answeredExercises} de {stats.totalExercises} exercícios
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progresso por tópico */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Star className="h-5 w-5" />
            <span>Progresso por Matéria</span>
          </CardTitle>
          <CardDescription>Veja como você está em cada tópico</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topicProgress.map((topic) => (
              <div key={topic.topic} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-sm">
                      {topic.topic}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {topic.answered}/{topic.total} exercícios
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-green-600">{topic.accuracy.toFixed(0)}% acerto</span>
                    <Badge variant="outline" className="text-xs">
                      {topic.points} pts
                    </Badge>
                  </div>
                </div>
                <div className="space-y-1">
                  <Progress value={topic.progress} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Progresso: {topic.progress.toFixed(0)}%</span>
                    <span>{topic.correct} corretos</span>
                  </div>
                </div>
              </div>
            ))}

            {topicProgress.length === 0 && (
              <div className="text-center py-8">
                <Star className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">Comece a resolver exercícios para ver seu progresso!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Conquistas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Minhas Conquistas</span>
          </CardTitle>
          <CardDescription>Parabéns pelas suas conquistas! 🎉</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div key={index} className={`p-3 rounded-lg ${achievement.color} flex items-center space-x-3`}>
                <div className="text-2xl">{achievement.icon}</div>
                <div>
                  <p className="font-medium text-sm">{achievement.title}</p>
                  <p className="text-xs opacity-80">{achievement.description}</p>
                </div>
              </div>
            ))}

            {achievements.length === 0 && (
              <div className="col-span-2 text-center py-8">
                <Award className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500">Continue estudando para desbloquear conquistas!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Motivação */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="text-center py-6">
          <Zap className="h-8 w-8 text-purple-600 mx-auto mb-2" />
          <h3 className="font-bold text-lg text-purple-900 mb-1">Continue assim!</h3>
          <p className="text-purple-700 text-sm">
            {stats.correctAnswers === 0
              ? "Que tal começar com um exercício fácil? Você consegue! 💪"
              : stats.accuracyRate >= 80
                ? "Você está mandando muito bem! Continue praticando! 🌟"
                : "Cada erro é uma oportunidade de aprender. Não desista! 🚀"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
