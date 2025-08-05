"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, FileText } from "lucide-react"
import { Separator } from "@/components/ui/separator"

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

export function ListManager() {
  const [lists, setLists] = useState<ExerciseList[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructions: "",
    questions: [] as Question[],
  })
  const [newQuestion, setNewQuestion] = useState({
    question: "",
    answer: "",
    hint: "",
    points: 5,
  })

  useEffect(() => {
    const saved = localStorage.getItem("exerciseLists")
    if (saved) {
      setLists(JSON.parse(saved))
    } else {
      // Adicionar listas de exemplo na primeira vez
      const exampleLists = getExampleLists()
      setLists(exampleLists)
      localStorage.setItem("exerciseLists", JSON.stringify(exampleLists))
    }
  }, [])

  const getExampleLists = (): ExerciseList[] => [
    {
      id: "diagnostic-eval",
      title: "Avaliação Diagnóstica de Matemática",
      description: "Avaliação completa para identificar o nível do aluno",
      instructions: "Resolva os exercícios abaixo com atenção.",
      createdAt: Date.now(),
      questions: [
        {
          id: "q1",
          question: "Dos números 1, 7, 9, 11 e 15, quais são primos?",
          answer: "7 e 11",
          hint: "Números primos só são divisíveis por 1 e por eles mesmos",
          points: 5,
        },
        {
          id: "q2",
          question:
            "Um mergulhador está a 5 metros abaixo do nível do mar (-5 m). Se ele descer mais 12 metros, qual será sua nova posição?",
          answer: "-17",
          hint: "Some os dois valores negativos: -5 + (-12)",
          points: 5,
        },
        {
          id: "q3",
          question: "Calcule o resultado de: -8 × (-5) = ?",
          answer: "40",
          hint: "Multiplicação de dois números negativos resulta em positivo",
          points: 5,
        },
        {
          id: "q4",
          question: "Calcule o resultado de: 45 ÷ (-9) = ?",
          answer: "-5",
          hint: "Divisão de positivo por negativo resulta em negativo",
          points: 5,
        },
        {
          id: "q5",
          question: "Some as frações: 2/3 + 1/6 = ?",
          answer: "5/6",
          hint: "Encontre o denominador comum (6) e some os numeradores",
          points: 5,
        },
        {
          id: "q6",
          question: "Subtraia as frações: 5/4 - 1/2 = ?",
          answer: "3/4",
          hint: "Transforme 1/2 em 2/4 e depois subtraia",
          points: 5,
        },
        {
          id: "q7",
          question: "Simplifique a fração 18/24 até torná-la irredutível.",
          answer: "3/4",
          hint: "Divida numerador e denominador pelo maior divisor comum (6)",
          points: 5,
        },
        {
          id: "q8",
          question: "Transforme o número decimal 0,4 em uma fração.",
          answer: "2/5",
          hint: "0,4 = 4/10, agora simplifique dividindo por 2",
          points: 5,
        },
        {
          id: "q9",
          question: "Qual é o valor de √81 + √16?",
          answer: "13",
          hint: "√81 = 9 e √16 = 4, então some os resultados",
          points: 5,
        },
        {
          id: "q10",
          question: "Qual é a raiz quadrada de 144?",
          answer: "12",
          hint: "Que número multiplicado por ele mesmo dá 144?",
          points: 5,
        },
        {
          id: "q11",
          question: "Se y = 4, qual é o valor da expressão 5y - 7?",
          answer: "13",
          hint: "Substitua y por 4: 5×4 - 7",
          points: 5,
        },
        {
          id: "q12",
          question:
            "Ana gastou 1/3 de seu dinheiro e depois gastou mais R$ 25,00. Se ela começou com R$ 150,00, quanto dinheiro sobrou?",
          answer: "75",
          hint: "1/3 de 150 = 50. Então: 150 - 50 - 25 = ?",
          points: 10,
        },
        {
          id: "q13",
          question:
            "Uma locadora cobra R$ 15,00 fixo + R$ 8,00 por hora. Joana usou 3h e Pedro 5h. Qual o valor total que pagaram juntos?",
          answer: "94",
          hint: "Joana: 15 + 8×3 = 39. Pedro: 15 + 8×5 = 55. Total = 39 + 55",
          points: 10,
        },
      ],
    },
    {
      id: "integers-list",
      title: "Lista 1 - Números Inteiros",
      description: "Exercícios sobre operações com números inteiros",
      instructions: "Resolva as operações com números inteiros.",
      createdAt: Date.now(),
      questions: [
        {
          id: "q1",
          question: "Escreva os números inteiros entre -5 e 3",
          answer: "-4, -3, -2, -1, 0, 1, 2",
          hint: "Liste todos os números inteiros do intervalo, sem incluir -5 e 3",
          points: 5,
        },
        {
          id: "q2",
          question: "Resolva: -4 + 9 =",
          answer: "5",
          hint: "Soma de números com sinais diferentes: subtraia e mantenha o sinal do maior",
          points: 3,
        },
        {
          id: "q3",
          question: "Resolva: 7 - 12 =",
          answer: "-5",
          hint: "7 - 12 é o mesmo que 7 + (-12)",
          points: 3,
        },
        {
          id: "q4",
          question: "Resolva: -6 - 3 =",
          answer: "-9",
          hint: "Subtrair um positivo é somar um negativo: -6 + (-3)",
          points: 3,
        },
        {
          id: "q5",
          question: "Resolva: -5 + (-2) =",
          answer: "-7",
          hint: "Soma de dois negativos: some os valores e mantenha o sinal negativo",
          points: 3,
        },
        {
          id: "q6",
          question: "Resolva: -8 × 2 =",
          answer: "-16",
          hint: "Multiplicação de negativo por positivo resulta em negativo",
          points: 3,
        },
        {
          id: "q7",
          question: "Resolva: -4 × (-3) =",
          answer: "12",
          hint: "Multiplicação de dois negativos resulta em positivo",
          points: 3,
        },
        {
          id: "q8",
          question: "Resolva: -12 ÷ 3 =",
          answer: "-4",
          hint: "Divisão de negativo por positivo resulta em negativo",
          points: 3,
        },
        {
          id: "q9",
          question: "Resolva: -12 ÷ (-3) =",
          answer: "4",
          hint: "Divisão de dois negativos resulta em positivo",
          points: 3,
        },
        {
          id: "q10",
          question: "Resolva: -30 ÷ (-10) =",
          answer: "3",
          hint: "Divisão de dois negativos resulta em positivo",
          points: 3,
        },
        {
          id: "q11",
          question: "Em uma cidade estava 2°C. Caiu 5 graus. Qual a nova temperatura?",
          answer: "-3",
          hint: "2 - 5 = ?",
          points: 5,
        },
        {
          id: "q12",
          question: "Um time perdeu 3 pontos em 4 jogos. Qual a pontuação total?",
          answer: "-12",
          hint: "Perdeu 3 pontos por jogo, em 4 jogos: -3 × 4",
          points: 5,
        },
        {
          id: "q13",
          question: "Uma empresa teve prejuízo de R$ 5.000 e depois lucro de R$ 12.000. Qual o saldo?",
          answer: "7000",
          hint: "-5000 + 12000 = ?",
          points: 5,
        },
      ],
    },
    {
      id: "fractions-decimals",
      title: "Lista 2 - Frações e Decimais",
      description: "Exercícios sobre frações e números decimais",
      instructions: "Resolva as operações com frações e decimais.",
      createdAt: Date.now(),
      questions: [
        {
          id: "q1",
          question: "Escreva como fração: 0,5 ; 1,5 e 0,333…",
          answer: "1/2 ; 3/2 ; 1/3",
          hint: "0,5 = 5/10 = 1/2; 1,5 = 15/10 = 3/2; 0,333... = 1/3",
          points: 5,
        },
        {
          id: "q2",
          question: "Escreva como decimal: 3/4, 1/4 e 8/4",
          answer: "0,75 ; 0,25 ; 2",
          hint: "Divida o numerador pelo denominador",
          points: 5,
        },
        {
          id: "q3",
          question: "Escreva a fração equivalente a 2/3 com denominador 12",
          answer: "8/12",
          hint: "Multiplique numerador e denominador por 4",
          points: 3,
        },
        {
          id: "q4",
          question: "Qual é maior: 2/5 ou 0,6?",
          answer: "0,6",
          hint: "Transforme 2/5 em decimal: 2÷5 = 0,4",
          points: 3,
        },
        {
          id: "q5",
          question: "Simplifique a fração: 8/12",
          answer: "2/3",
          hint: "Divida numerador e denominador por 4",
          points: 3,
        },
        {
          id: "q6",
          question: "Multiplique: 3/4 × 2/5",
          answer: "6/20 ou 3/10",
          hint: "Multiplique numerador com numerador e denominador com denominador",
          points: 5,
        },
        {
          id: "q7",
          question: "Divida: 4/5 ÷ 2/3",
          answer: "12/10 ou 6/5",
          hint: "Multiplicar pela fração inversa: 4/5 × 3/2",
          points: 5,
        },
        {
          id: "q8",
          question: "Some: 1/4 + 2/4",
          answer: "3/4",
          hint: "Denominadores iguais: some apenas os numeradores",
          points: 3,
        },
        {
          id: "q9",
          question: "Subtraia: 3/5 - 1/10",
          answer: "5/10 ou 1/2",
          hint: "Transforme 3/5 em 6/10 e depois subtraia",
          points: 5,
        },
        {
          id: "q10",
          question: "Transforme 0,125 em fração simplificada",
          answer: "1/8",
          hint: "0,125 = 125/1000, agora simplifique dividindo por 125",
          points: 5,
        },
        {
          id: "q11",
          question: "João comeu 2/3 da pizza e Ana comeu 1/6. Quanto comeram juntos?",
          answer: "5/6",
          hint: "Transforme 2/3 em 4/6 e some com 1/6",
          points: 5,
        },
        {
          id: "q12",
          question: "Quanto falta para completar 1 se já temos 7/10?",
          answer: "3/10",
          hint: "1 - 7/10 = 10/10 - 7/10 = ?",
          points: 5,
        },
      ],
    },
  ]

  const saveLists = (newLists: ExerciseList[]) => {
    setLists(newLists)
    localStorage.setItem("exerciseLists", JSON.stringify(newLists))
  }

  const handleSubmit = () => {
    if (!formData.title || formData.questions.length === 0) return

    const list: ExerciseList = {
      id: editingId || Date.now().toString(),
      ...formData,
      createdAt: Date.now(),
    }

    if (editingId) {
      const updated = lists.map((l) => (l.id === editingId ? list : l))
      saveLists(updated)
      setEditingId(null)
    } else {
      saveLists([...lists, list])
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      instructions: "",
      questions: [],
    })
    setNewQuestion({
      question: "",
      answer: "",
      hint: "",
      points: 5,
    })
    setIsCreating(false)
  }

  const addQuestion = () => {
    if (!newQuestion.question || !newQuestion.answer) return

    const question: Question = {
      id: Date.now().toString(),
      ...newQuestion,
    }

    setFormData({
      ...formData,
      questions: [...formData.questions, question],
    })

    setNewQuestion({
      question: "",
      answer: "",
      hint: "",
      points: 5,
    })
  }

  const removeQuestion = (questionId: string) => {
    setFormData({
      ...formData,
      questions: formData.questions.filter((q) => q.id !== questionId),
    })
  }

  const handleEdit = (list: ExerciseList) => {
    setFormData({
      title: list.title,
      description: list.description,
      instructions: list.instructions,
      questions: list.questions,
    })
    setEditingId(list.id)
    setIsCreating(true)
  }

  const handleDelete = (id: string) => {
    const updated = lists.filter((l) => l.id !== id)
    saveLists(updated)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Listas de Exercícios</h2>
          <p className="text-gray-600">Crie listas completas de exercícios para avaliações</p>
        </div>
        <Button onClick={() => setIsCreating(true)} disabled={isCreating}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Lista
        </Button>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar" : "Criar"} Lista de Exercícios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título da Lista</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Avaliação de Álgebra"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Input
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Breve descrição da lista"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructions">Instruções</Label>
                <Textarea
                  id="instructions"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  placeholder="Instruções para o aluno..."
                  rows={2}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Adicionar Questão</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="question">Pergunta</Label>
                  <Textarea
                    id="question"
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({ ...newQuestion, question: e.target.value })}
                    placeholder="Digite a pergunta..."
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="answer">Resposta</Label>
                    <Input
                      id="answer"
                      value={newQuestion.answer}
                      onChange={(e) => setNewQuestion({ ...newQuestion, answer: e.target.value })}
                      placeholder="Resposta correta"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="points">Pontos</Label>
                    <Input
                      id="points"
                      type="number"
                      value={newQuestion.points}
                      onChange={(e) => setNewQuestion({ ...newQuestion, points: Number.parseInt(e.target.value) || 5 })}
                      min="1"
                      max="20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hint">Dica (opcional)</Label>
                  <Input
                    id="hint"
                    value={newQuestion.hint}
                    onChange={(e) => setNewQuestion({ ...newQuestion, hint: e.target.value })}
                    placeholder="Dica para ajudar o aluno..."
                  />
                </div>
                <Button onClick={addQuestion} disabled={!newQuestion.question || !newQuestion.answer}>
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Questão
                </Button>
              </div>
            </div>

            {formData.questions.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Questões da Lista ({formData.questions.length})</h3>
                  <div className="space-y-3">
                    {formData.questions.map((question, index) => (
                      <Card key={question.id} className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-medium text-sm">
                              {index + 1}. {question.question}
                            </p>
                            <p className="text-sm text-green-600 mt-1">Resposta: {question.answer}</p>
                            {question.hint && <p className="text-sm text-blue-600 mt-1">Dica: {question.hint}</p>}
                            <Badge variant="outline" className="mt-2">
                              {question.points} pts
                            </Badge>
                          </div>
                          <Button size="sm" variant="outline" onClick={() => removeQuestion(question.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="flex space-x-2">
              <Button onClick={handleSubmit} disabled={!formData.title || formData.questions.length === 0}>
                <Save className="h-4 w-4 mr-2" />
                {editingId ? "Atualizar" : "Salvar"} Lista
              </Button>
              <Button variant="outline" onClick={resetForm}>
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {lists.map((list) => (
          <Card key={list.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>{list.title}</span>
                  </CardTitle>
                  <CardDescription>{list.description}</CardDescription>
                </div>
                <Badge variant="secondary">{list.questions.length} questões</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  <strong>Instruções:</strong> {list.instructions}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">
                      {list.questions.reduce((sum, q) => sum + q.points, 0)} pontos totais
                    </Badge>
                    <span className="text-sm text-gray-500">
                      Criada em {new Date(list.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(list)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleDelete(list.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {lists.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-500">Nenhuma lista criada ainda.</p>
              <p className="text-sm text-gray-400">Clique em "Nova Lista" para começar!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
