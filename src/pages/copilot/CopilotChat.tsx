import { OdooLayout } from "@/components/odoo/OdooLayout";
import { copilotMenu } from "./CopilotOverview";
import { defaultChatMessages, type ChatMessage } from "@/data/mockData";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

const quickQuestions = [
  "Pourquoi rupture sur Huile Magasin A ?",
  "Propose commande Ramadan",
  "Quel produit en surstock ?",
  "Résumé stock critique",
];

export default function CopilotChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(defaultChatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg: ChatMessage = { id: messages.length + 1, role: "user", content: msg, timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply: ChatMessage = {
        id: messages.length + 2, role: "assistant",
        content: "Merci pour votre question. Voici mon analyse basée sur les données actuelles du stock, des ventes et des lead times fournisseurs.\n\n📊 **Résumé** : J'ai identifié les points clés et prépare une recommandation.\n\n*Basé sur : données stock temps réel, historique ventes 12 mois, paramètres fournisseurs.*",
        timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
        actions: [{ label: "Générer RFQ", type: "create_rfq" }, { label: "Envoyer pour validation", type: "send_validation" }],
      };
      setMessages(prev => [...prev, reply]);
      setTyping(false);
    }, 1500);
  };

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="flex flex-col h-[calc(100vh-92px)]">
        {/* Header */}
        <div className="odoo-control-panel flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          <span className="text-sm font-semibold">Copilot IA — Assistant Retail</span>
          <span className="text-xs text-muted-foreground ml-2">Posez vos questions sur le stock, les prévisions, les recommandations</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(m => (
            <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              <div className={`max-w-[70%] ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border'} rounded-lg px-4 py-3`}>
                {m.role === 'assistant' ? (
                  <div className="prose prose-sm max-w-none text-xs [&_p]:my-1 [&_table]:text-xs [&_th]:px-2 [&_td]:px-2 [&_strong]:font-semibold">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm">{m.content}</p>
                )}
                {m.actions && (
                  <div className="flex gap-2 mt-2 pt-2 border-t border-border/30">
                    {m.actions.map((a, i) => (
                      <button key={i} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium">
                        {a.label}
                      </button>
                    ))}
                  </div>
                )}
                <span className="text-[10px] opacity-60 mt-1 block">{m.timestamp}</span>
              </div>
              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-card border rounded-lg px-4 py-3">
                <div className="flex gap-1"><span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" /><span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.1s]" /><span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.2s]" /></div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick questions */}
        <div className="px-4 pb-2 flex gap-2 flex-wrap">
          {quickQuestions.map(q => (
            <button key={q} onClick={() => send(q)} className="text-xs px-2 py-1 rounded-full border hover:bg-secondary transition-colors flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-primary" /> {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 pt-0">
          <div className="flex gap-2 items-center border rounded-lg bg-card px-3 py-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Posez votre question au Copilot IA..."
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <button onClick={() => send()} className="p-1.5 rounded bg-primary text-primary-foreground hover:opacity-90">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </OdooLayout>
  );
}
