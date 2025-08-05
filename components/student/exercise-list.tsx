"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react"

interface Exercise {
  id: string
  title: string
  description: string
  question: string
  answer: string
  difficulty: "facil" | "medio" | "dificil"
  topic: string
  points: number
}

interface StudentAnswer {
  exerciseId: string
  answer: string
  isCorrect: boolean
  timestamp: number
  attempts?: number
}

export function ExerciseList() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [studentAnswers, setStudentAnswers] = useState<StudentAnswer[]>([])
  const [currentAnswer, setCurrentAnswer] = useState<{ [key: string]: string }>({})
  const [showResults, setShowResults] = useState<{ [key: string]: boolean }>({})
  const [exerciseAttempts, setExerciseAttempts] = useState<{ [key: string]: number }>({})

  useEffect(() => {
    const savedExercises = localStorage.getItem("exercises")
    if (savedExercises) {
      setExercises(JSON.parse(savedExercises))
    }

    const savedAnswers = localStorage.getItem("studentAnswers")
    if (savedAnswers) {
      setStudentAnswers(JSON.parse(savedAnswers))
    }

    const savedAttempts = localStorage.getItem("exerciseAttempts")
    if (savedAttempts) {
      setExerciseAttempts(JSON.parse(savedAttempts))
    }
  }, [])

  const handleSubmitAnswer = (exercise: Exercise) => {
    const userAnswer = currentAnswer[exercise.id]?.trim().toLowerCase()
    const correctAnswer = exercise.answer.trim().toLowerCase()
    const isCorrect = userAnswer === correctAnswer

    // Obter tentativas atuais
    const currentAttempts = exerciseAttempts[exercise.id] || 0
    const newAttempts = currentAttempts + 1

    // Atualizar tentativas
    const updatedAttempts = { ...exerciseAttempts, [exercise.id]: newAttempts }
    setExerciseAttempts(updatedAttempts)
    localStorage.setItem("exerciseAttempts", JSON.stringify(updatedAttempts))

    const newAnswer: StudentAnswer = {
      exerciseId: exercise.id,
      answer: currentAnswer[exercise.id],
      isCorrect,
      timestamp: Date.now(),
      attempts: newAttempts,
    }

    const updatedAnswers = [...studentAnswers.filter((a) => a.exerciseId !== exercise.id), newAnswer]
    setStudentAnswers(updatedAnswers)
    localStorage.setItem("studentAnswers", JSON.stringify(updatedAnswers))

    // Atualizar pontos se correto
    if (isCorrect) {
      const currentPoints = Number.parseInt(localStorage.getItem("studentPoints") || "0")
      const newPoints = currentPoints + exercise.points
      localStorage.setItem("studentPoints", newPoints.toString())
    }

    setShowResults({ ...showResults, [exercise.id]: true })
  }

  const getAnswerForExercise = (exerciseId: string) => {
    return studentAnswers.find((a) => a.exerciseId === exerciseId)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "facil":
        return "bg-green-100 text-green-800"
      case "medio":
        return "bg-yellow-100 text-yellow-800"
      case "dificil":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const resetAnswer = (exerciseId: string) => {
    setShowResults({ ...showResults, [exerciseId]: false })
    setCurrentAnswer({ ...currentAnswer, [exerciseId]: "" })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Exercícios Disponíveis</h2>
        <p className="text-gray-600">Resolva os exercícios e ganhe pontos! 🎯</p>
      </div>

      <div className="grid gap-6">
        {exercises.map((exercise) => {
          const studentAnswer = getAnswerForExercise(exercise.id)
          const showResult = showResults[exercise.id]

          return (
            <Card key={exercise.id} className="relative">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <span>{exercise.title}</span>
                      {studentAnswer?.isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                    </CardTitle>
                    <CardDescription>{exercise.description}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                    <Badge variant="outline" className="flex items-center space-x-1">
                      <Trophy className="h-3 w-3" />
                      <span>{exercise.points} pts</span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900 mb-2">Pergunta:</p>
                  <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{exercise.question}</p>
                </div>

                {!showResult && !studentAnswer && (
                  <div className="space-y-3">
                    <label className="font-medium text-gray-900">Sua resposta:</label>
                    <Textarea
                      value={currentAnswer[exercise.id] || ""}
                      onChange={(e) =>
                        setCurrentAnswer({
                          ...currentAnswer,
                          [exercise.id]: e.target.value,
                        })
                      }
                      placeholder="Digite sua resposta aqui..."
                      rows={3}
                    />
                    <Button
                      onClick={() => handleSubmitAnswer(exercise)}
                      disabled={!currentAnswer[exercise.id]?.trim()}
                      className="w-full"
                    >
                      Enviar Resposta
                    </Button>
                  </div>
                )}

                {(showResult || studentAnswer) && (
                  <div className="space-y-3">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-medium text-gray-900 mb-1">Sua resposta:</p>
                      <p className="text-gray-700">{studentAnswer?.answer || currentAnswer[exercise.id]}</p>
                    </div>

                    <div
                      className={`p-3 rounded-lg ${
                        studentAnswer?.isCorrect
                          ? "bg-green-50 border border-green-200"
                          : "bg-red-50 border border-red-200"
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-2">
                        {studentAnswer?.isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                        <p className={`font-medium ${studentAnswer?.isCorrect ? "text-green-800" : "text-red-800"}`}>
                          {studentAnswer?.isCorrect
                            ? "Correto! 🎉"
                            : exerciseAttempts[exercise.id] >= 3
                              ? "Tentativas esgotadas 😔"
                              : `Incorreto - Tentativa ${exerciseAttempts[exercise.id]}/3`}
                        </p>
                      </div>

                      {/* Só mostrar resposta correta se esgotou tentativas ou acertou */}
                      {!studentAnswer?.isCorrect && exerciseAttempts[exercise.id] >= 3 && (
                        <div>
                          <p className="font-medium text-gray-900 mb-1">Resposta correta:</p>
                          <p className="text-gray-700">{exercise.answer}</p>
                        </div>
                      )}

                      {studentAnswer?.isCorrect && (
                        <p className="text-green-700">Você ganhou {exercise.points} pontos! 🏆</p>
                      )}

                      {/* Botão tentar novamente só se ainda tem tentativas */}
                      {!studentAnswer?.isCorrect && exerciseAttempts[exercise.id] < 3 && (
                        <Button variant="outline" onClick={() => resetAnswer(exercise.id)} className="mt-2">
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Tentar Novamente ({3 - exerciseAttempts[exercise.id]} tentativas restantes)
                        </Button>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t">
                  <Badge variant="secondary">{exercise.topic}</Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {exercises.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-500">Nenhum exercício disponível ainda.</p>
              <p className="text-sm text-gray-400">Aguarde seu professor adicionar exercícios!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
