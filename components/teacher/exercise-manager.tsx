"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save } from "lucide-react"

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

export function ExerciseManager() {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    question: "",
    answer: "",
    difficulty: "facil" as const,
    topic: "",
    points: 10,
  })

  useEffect(() => {
    const saved = localStorage.getItem("exercises")
    if (saved) {
      setExercises(JSON.parse(saved))
    }
  }, [])

  const saveExercises = (newExercises: Exercise[]) => {
    setExercises(newExercises)
    localStorage.setItem("exercises", JSON.stringify(newExercises))
  }

  const handleSubmit = () => {
    if (!formData.title || !formData.question || !formData.answer) return

    const exercise: Exercise = {
      id: editingId || Date.now().toString(),
      ...formData,
    }

    if (editingId) {
      const updated = exercises.map((ex) => (ex.id === editingId ? exercise : ex))
      saveExercises(updated)
      setEditingId(null)
    } else {
      saveExercises([...exercises, exercise])
    }

    setFormData({
      title: "",
      description: "",
      question: "",
      answer: "",
      difficulty: "facil",
      topic: "",
      points: 10,
    })
    setIsCreating(false)
  }

  const handleEdit = (exercise: Exercise) => {
    setFormData(exercise)
    setEditingId(exercise.id)
    setIsCreating(true)
  }

  const handleDelete = (id: string) => {
    const updated = exercises.filter((ex) => ex.id !== id)
    saveExercises(updated)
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Exercícios</h2>
          <p className="text-gray-600">Crie e organize exercícios para sua filha</p>
        </div>
        <Button onClick={() => setIsCreating(true)} disabled={isCreating}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Exercício
        </Button>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar" : "Criar"} Exercício</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Equações do 1º grau"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Tópico</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="Ex: Álgebra"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Breve descrição do exercício..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="question">Pergunta</Label>
              <Textarea
                id="question"
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                placeholder="Digite a pergunta do exercício..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="answer">Resposta</Label>
              <Textarea
                id="answer"
                value={formData.answer}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                placeholder="Digite a resposta correta..."
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Dificuldade</Label>
                <Select
                  value={formData.difficulty}
                  onValueChange={(value: any) => setFormData({ ...formData, difficulty: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="facil">Fácil</SelectItem>
                    <SelectItem value="medio">Médio</SelectItem>
                    <SelectItem value="dificil">Difícil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="points">Pontos</Label>
                <Input
                  id="points"
                  type="number"
                  value={formData.points}
                  onChange={(e) => setFormData({ ...formData, points: Number.parseInt(e.target.value) || 10 })}
                  min="1"
                  max="100"
                />
              </div>
            </div>

            <div className="flex space-x-2">
              <Button onClick={handleSubmit}>
                <Save className="h-4 w-4 mr-2" />
                {editingId ? "Atualizar" : "Salvar"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsCreating(false)
                  setEditingId(null)
                  setFormData({
                    title: "",
                    description: "",
                    question: "",
                    answer: "",
                    difficulty: "facil",
                    topic: "",
                    points: 10,
                  })
                }}
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {exercises.map((exercise) => (
          <Card key={exercise.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{exercise.title}</CardTitle>
                  <CardDescription>{exercise.description}</CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                  <Badge variant="outline">{exercise.points} pts</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700">Pergunta:</p>
                  <p className="text-sm text-gray-600">{exercise.question}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Resposta:</p>
                  <p className="text-sm text-gray-600">{exercise.answer}</p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Badge variant="secondary">{exercise.topic}</Badge>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(exercise)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(exercise.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {exercises.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-500">Nenhum exercício criado ainda.</p>
              <p className="text-sm text-gray-400">Clique em "Novo Exercício" para começar!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
