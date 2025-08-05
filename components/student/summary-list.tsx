"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react"

interface Summary {
  id: string
  title: string
  topic: string
  content: string
  createdAt: number
}

export function SummaryList() {
  const [summaries, setSummaries] = useState<Summary[]>([])
  const [expandedSummaries, setExpandedSummaries] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    const saved = localStorage.getItem("summaries")
    if (saved) {
      setSummaries(JSON.parse(saved))
    }
  }, [])

  const toggleExpanded = (id: string) => {
    setExpandedSummaries({
      ...expandedSummaries,
      [id]: !expandedSummaries[id],
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Resumos de Estudo</h2>
        <p className="text-gray-600">Material de apoio para seus estudos 📚</p>
      </div>

      <div className="grid gap-4">
        {summaries.map((summary) => {
          const isExpanded = expandedSummaries[summary.id]

          return (
            <Card key={summary.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <BookOpen className="h-5 w-5 text-blue-600" />
                      <span>{summary.title}</span>
                    </CardTitle>
                    <CardDescription>Criado em {new Date(summary.createdAt).toLocaleDateString()}</CardDescription>
                  </div>
                  <Badge variant="secondary">{summary.topic}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
                      {isExpanded
                        ? summary.content
                        : `${summary.content.substring(0, 300)}${summary.content.length > 300 ? "..." : ""}`}
                    </pre>
                  </div>

                  {summary.content.length > 300 && (
                    <Button variant="ghost" size="sm" onClick={() => toggleExpanded(summary.id)} className="w-full">
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-4 w-4 mr-2" />
                          Mostrar menos
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4 mr-2" />
                          Mostrar mais
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}

        {summaries.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Nenhum resumo disponível ainda.</p>
              <p className="text-sm text-gray-400">Aguarde seu professor adicionar materiais de estudo!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
