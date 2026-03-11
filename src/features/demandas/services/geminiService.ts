import { GoogleGenAI } from '@google/genai';

export type Priority = 'alta' | 'media' | 'baixa';
export type Category =
  | 'Trabalho'
  | 'Pessoal'
  | 'Igreja'
  | 'Estudos'
  | 'Saúde'
  | 'Financeiro'
  | 'Outros';

export interface ExtractedTask {
  id: number;
  title: string;
  priority: Priority;
  category: Category;
  suggestedDate: string; // e.g. "Hoje", "Esta semana", "Em breve"
  status: 'pendente' | 'concluida';
}

const SYSTEM_PROMPT = `Você é um assistente de produtividade especializado em organizar tarefas.
Receba a transcrição de um áudio com atividades que o usuário precisa fazer e retorne APENAS um array JSON válido com as tarefas extraídas.

Regras:
- Identifique cada tarefa mencionada individualmente
- Classifique a prioridade: "alta" (urgente, hoje, importante), "media" (esta semana, em breve), "baixa" (qualquer hora, atividades simples)
- Classifique a categoria: "Trabalho", "Pessoal", "Igreja", "Estudos", "Saúde", "Financeiro" ou "Outros"
- suggestedDate: "Hoje", "Esta semana", "Em breve" ou "Sem prazo"
- status sempre "pendente"
- Retorne SOMENTE o JSON, sem markdown, sem explicações

Formato esperado:
[{"title":"...","priority":"alta|media|baixa","category":"...","suggestedDate":"...","status":"pendente"}]`;

export async function extractTasksFromTranscript(
  transcript: string
): Promise<ExtractedTask[]> {
  const apiKey = (process.env.GEMINI_API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY);
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
    throw new Error('GEMINI_API_KEY não configurada. Adicione sua chave no arquivo .env');
  }

  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: [
      { role: 'user', parts: [{ text: SYSTEM_PROMPT + '\n\nTranscrição:\n' + transcript }] },
    ],
  });

  const raw = response.text?.trim() ?? '';

  // Remove markdown code fences if present
  const clean = raw.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();

  const parsed = JSON.parse(clean) as any[];

  return parsed.map((t, i) => ({ 
    ...t, 
    id: Date.now() + i,
    status: t.status as 'pendente' | 'concluida'
  })) as ExtractedTask[];
}
