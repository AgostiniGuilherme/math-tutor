"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Save, BookOpen } from "lucide-react"

interface Summary {
  id: string
  title: string
  topic: string
  content: string
  createdAt: number
}

export function SummaryManager() {
  const [summaries, setSummaries] = useState<Summary[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    content: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("summaries")
    if (saved) {
      setSummaries(JSON.parse(saved))
    }
  }, [])

  const saveSummaries = (newSummaries: Summary[]) => {
    setSummaries(newSummaries)
    localStorage.setItem("summaries", JSON.stringify(newSummaries))
  }

  const handleSubmit = () => {
    if (!formData.title || !formData.content) return

    const summary: Summary = {
      id: editingId || Date.now().toString(),
      ...formData,
      createdAt: Date.now(),
    }

    if (editingId) {
      const updated = summaries.map((s) => (s.id === editingId ? summary : s))
      saveSummaries(updated)
      setEditingId(null)
    } else {
      saveSummaries([...summaries, summary])
    }

    setFormData({
      title: "",
      topic: "",
      content: "",
    })
    setIsCreating(false)
  }

  const handleEdit = (summary: Summary) => {
    setFormData({
      title: summary.title,
      topic: summary.topic,
      content: summary.content,
    })
    setEditingId(summary.id)
    setIsCreating(true)
  }

  const handleDelete = (id: string) => {
    const updated = summaries.filter((s) => s.id !== id)
    saveSummaries(updated)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gerenciar Resumos</h2>
          <p className="text-gray-600">Crie resumos e materiais de estudo</p>
        </div>
        <Button onClick={() => setIsCreating(true)} disabled={isCreating}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Resumo
        </Button>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar" : "Criar"} Resumo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Frações - Conceitos Básicos"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Tópico</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="Ex: Aritmética"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Conteúdo</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Digite o conteúdo do resumo..."
                rows={10}
                className="font-mono text-sm"
              />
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
                    topic: "",
                    content: "",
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
        {summaries.map((summary) => (
          <Card key={summary.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>{summary.title}</span>
                  </CardTitle>
                  <CardDescription>Criado em {new Date(summary.createdAt).toLocaleDateString()}</CardDescription>
                </div>
                <Badge variant="secondary">{summary.topic}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                    {summary.content.length > 200 ? `${summary.content.substring(0, 200)}...` : summary.content}
                  </pre>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(summary)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(summary.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {summaries.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-gray-500">Nenhum resumo criado ainda.</p>
              <p className="text-sm text-gray-400">Clique em "Novo Resumo" para começar!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
