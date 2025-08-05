"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, CheckCircle, XCircle, Lightbulb, RotateCcw, Trophy, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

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

interface ListExerciseViewProps {
  list: ExerciseList
  onBack: () => void
}

export function ListExerciseView({ list, onBack }: ListExerciseViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<{ [questionId: string]: string }>({})
  const [progress, setProgress] = useState<ListProgress>({
    listId: list.id,
    completedQuestions: [],
    correctAnswers: [],
    attempts: {},
    startedAt: Date.now(),
  })
  const [showResult, setShowResult] = useState<{ [questionId: string]: boolean }>({})
  const [showHint, setShowHint] = useState<{ [questionId: string]: boolean }>({})

  useEffect(() => {
    const savedProgress = localStorage.getItem("listProgress")
    if (savedProgress) {
      const allProgress = JSON.parse(savedProgress)
      if (allProgress[list.id]) {
        setProgress(allProgress[list.id])
      }
    }
  }, [list.id])

  const saveProgress = (newProgress: ListProgress) => {
    setProgress(newProgress)
    const savedProgress = localStorage.getItem("listProgress")
    const allProgress = savedProgress ? JSON.parse(savedProgress) : {}
    allProgress[list.id] = newProgress
    localStorage.setItem("listProgress", JSON.stringify(allProgress))
  }

  const currentQuestion = list.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === list.questions.length - 1
  const isFirstQuestion = currentQuestionIndex === 0

  const handleSubmitAnswer = () => {
    const userAnswer = userAnswers[currentQuestion.id]?.trim().toLowerCase()
    const correctAnswer = currentQuestion.answer.trim().toLowerCase()
    const isCorrect = userAnswer === correctAnswer

    const currentAttempts = progress.attempts[currentQuestion.id] || 0
    const newAttempts = currentAttempts + 1

    const newProgress = {
      ...progress,
      attempts: {
        ...progress.attempts,
        [currentQuestion.id]: newAttempts,
      },
    }

    // Se acertou ou esgotou as tentativas, marcar como completada
    if (isCorrect || newAttempts >= 3) {
      newProgress.completedQuestions = [...new Set([...progress.completedQuestions, currentQuestion.id])]

      if (isCorrect) {
        newProgress.correctAnswers = [...new Set([...progress.correctAnswers, currentQuestion.id])]

        // Adicionar pontos ao total do estudante
        const currentPoints = Number.parseInt(localStorage.getItem("studentPoints") || "0")
        const newPoints = currentPoints + currentQuestion.points
        localStorage.setItem("studentPoints", newPoints.toString())
      }

      // Se completou todas as questões
      if (newProgress.completedQuestions.length === list.questions.length) {
        newProgress.completedAt = Date.now()
      }
    }

    saveProgress(newProgress)
    setShowResult({ ...showResult, [currentQuestion.id]: true })
  }

  const handleNextQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const resetCurrentAnswer = () => {
    setShowResult({ ...showResult, [currentQuestion.id]: false })
    setShowHint({ ...showHint, [currentQuestion.id]: false })
    setUserAnswers({ ...userAnswers, [currentQuestion.id]: "" })
  }

  const isQuestionCompleted = progress.completedQuestions.includes(currentQuestion.id)
  const isQuestionCorrect = progress.correctAnswers.includes(currentQuestion.id)
  const currentAttempts = progress.attempts[currentQuestion.id] || 0
  const canAttempt = currentAttempts < 3 && !isQuestionCompleted
  const showResultForCurrent = showResult[currentQuestion.id] || isQuestionCompleted

  const getProgressPercentage = () => {
    return (progress.completedQuestions.length / list.questions.length) * 100
  }

  const getTotalEarnedPoints = () => {
    return progress.correctAnswers.reduce((sum, questionId) => {
      const question = list.questions.find((q) => q.id === questionId)
      return sum + (question?.points || 0)
    }, 0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack} className="flex items-center space-x-2 bg-transparent">
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar às Listas</span>
        </Button>
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="flex items-center space-x-1">
            <Trophy className="h-3 w-3" />
            <span>{getTotalEarnedPoints()} pontos</span>
          </Badge>
        </div>
      </div>

      {/* Título e Progresso */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{list.title}</span>
            <Badge variant="secondary">
              Questão {currentQuestionIndex + 1} de {list.questions.length}
            </Badge>
          </CardTitle>
          <CardDescription>{list.instructions}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso Geral</span>
              <span>
                {progress.completedQuestions.length}/{list.questions.length} questões (
                {getProgressPercentage().toFixed(0)}%)
              </span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Questão Atual */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg">
              {currentQuestionIndex + 1}. {currentQuestion.question}
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{currentQuestion.points} pts</Badge>
              {isQuestionCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
              {isQuestionCompleted && !isQuestionCorrect && <XCircle className="h-5 w-5 text-red-600" />}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Input da resposta */}
          {canAttempt && (
            <div className="space-y-3">
              <label className="font-medium text-gray-900">Sua resposta:</label>
              <Input
                value={userAnswers[currentQuestion.id] || ""}
                onChange={(e) =>
                  setUserAnswers({
                    ...userAnswers,
                    [currentQuestion.id]: e.target.value,
                  })
                }
                placeholder="Digite sua resposta aqui..."
                disabled={showResultForCurrent}
              />

              {currentAttempts > 0 && currentAttempts < 3 && !showResultForCurrent && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Tentativa {currentAttempts + 1} de 3.
                    {currentAttempts === 1 && " Você ainda tem 2 tentativas!"}
                    {currentAttempts === 2 && " Última tentativa! A resposta será revelada se errar."}
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex space-x-2">
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={!userAnswers[currentQuestion.id]?.trim()}
                  className="flex-1"
                >
                  Enviar Resposta
                </Button>
                {currentQuestion.hint && (
                  <Button
                    variant="outline"
                    onClick={() => setShowHint({ ...showHint, [currentQuestion.id]: true })}
                    disabled={showHint[currentQuestion.id]}
                  >
                    <Lightbulb className="h-4 w-4 mr-2" />
                    Dica
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Dica */}
          {showHint[currentQuestion.id] && currentQuestion.hint && (
            <Alert className="bg-blue-50 border-blue-200">
              <Lightbulb className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong>Dica:</strong> {currentQuestion.hint}
              </AlertDescription>
            </Alert>
          )}

          {/* Resultado */}
          {showResultForCurrent && (
            <div className="space-y-3">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="font-medium text-gray-900 mb-1">Sua resposta:</p>
                <p className="text-gray-700">{userAnswers[currentQuestion.id] || "Não respondida"}</p>
              </div>

              <div
                className={`p-3 rounded-lg ${
                  isQuestionCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  {isQuestionCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <p className={`font-medium ${isQuestionCorrect ? "text-green-800" : "text-red-800"}`}>
                    {isQuestionCorrect
                      ? "Correto! 🎉"
                      : currentAttempts >= 3
                        ? "Tentativas esgotadas 😔"
                        : `Incorreto - Tentativa ${currentAttempts}/3`}
                  </p>
                </div>

                {/* Só mostrar resposta correta se esgotou tentativas ou acertou */}
                {!isQuestionCorrect && currentAttempts >= 3 && (
                  <div>
                    <p className="font-medium text-gray-900 mb-1">Resposta correta:</p>
                    <p className="text-gray-700">{currentQuestion.answer}</p>
                  </div>
                )}

                {isQuestionCorrect && <p className="text-green-700">Você ganhou {currentQuestion.points} pontos! 🏆</p>}

                {/* Botão tentar novamente só se ainda tem tentativas */}
                {!isQuestionCompleted && currentAttempts < 3 && (
                  <Button variant="outline" onClick={resetCurrentAnswer} className="mt-2 bg-transparent">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Tentar Novamente ({3 - currentAttempts} tentativas restantes)
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Navegação */}
          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={handlePreviousQuestion} disabled={isFirstQuestion}>
              Anterior
            </Button>
            <Button onClick={handleNextQuestion} disabled={isLastQuestion}>
              {isLastQuestion ? "Finalizar" : "Próxima"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resumo Final */}
      {progress.completedAt && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="text-center py-6">
            <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Lista Concluída! 🎉</h3>
            <p className="text-gray-700 mb-4">
              Você acertou {progress.correctAnswers.length} de {list.questions.length} questões e ganhou{" "}
              {getTotalEarnedPoints()} pontos!
            </p>
            <div className="flex justify-center space-x-4 text-sm">
              <div className="bg-white px-3 py-1 rounded-full">
                <span className="text-green-600 font-medium">
                  {((progress.correctAnswers.length / list.questions.length) * 100).toFixed(0)}% de acerto
                </span>
              </div>
              <div className="bg-white px-3 py-1 rounded-full">
                <span className="text-blue-600 font-medium">{getTotalEarnedPoints()} pontos ganhos</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
