import { useState } from "react";
import { Send, Paperclip, Clock, MessageCircle, Activity } from "lucide-react";

interface ChatterMessage {
  id: number;
  author: string;
  content: string;
  date: string;
  type: 'comment' | 'log';
}

interface OdooChatterProps {
  messages?: ChatterMessage[];
}

const defaultMessages: ChatterMessage[] = [
  { id: 1, author: "Admin", content: "Document créé", date: "23/02/2025 08:30", type: "log" },
  { id: 2, author: "Admin", content: "Commande confirmée par le service achats", date: "23/02/2025 09:15", type: "comment" },
];

export function OdooChatter({ messages: initialMessages }: OdooChatterProps) {
  const [messages, setMessages] = useState<ChatterMessage[]>(initialMessages || defaultMessages);
  const [newMsg, setNewMsg] = useState("");
  const [tab, setTab] = useState<'messages' | 'log'>('messages');

  const send = () => {
    if (!newMsg.trim()) return;
    setMessages([...messages, {
      id: messages.length + 1,
      author: "Admin",
      content: newMsg,
      date: new Date().toLocaleString("fr-FR"),
      type: "comment",
    }]);
    setNewMsg("");
  };

  const filtered = messages.filter((m) =>
    tab === "messages" ? m.type === "comment" : m.type === "log"
  );

  return (
    <div className="odoo-chatter">
      <div className="flex items-center gap-4 mb-3">
        <button onClick={() => setTab('messages')} className={`flex items-center gap-1 text-sm pb-1 border-b-2 ${tab === 'messages' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>
          <MessageCircle className="w-3.5 h-3.5" /> Messages
        </button>
        <button onClick={() => setTab('log')} className={`flex items-center gap-1 text-sm pb-1 border-b-2 ${tab === 'log' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>
          <Activity className="w-3.5 h-3.5" /> Journal
        </button>
      </div>

      <div className="flex gap-2 mb-3">
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0">AD</div>
        <div className="flex-1 border rounded">
          <input
            type="text"
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Écrire un message..."
            className="w-full px-3 py-2 text-sm bg-transparent outline-none"
          />
          <div className="flex items-center gap-1 px-2 pb-1.5">
            <button className="p-1 rounded hover:bg-secondary"><Paperclip className="w-3.5 h-3.5 text-muted-foreground" /></button>
            <div className="flex-1" />
            <button onClick={send} className="odoo-btn-primary text-xs flex items-center gap-1">
              <Send className="w-3 h-3" /> Envoyer
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((m) => (
          <div key={m.id} className="flex gap-2">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
              {m.author[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium">{m.author}</span>
                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" /> {m.date}
                </span>
              </div>
              <p className="text-xs text-foreground mt-0.5">{m.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
