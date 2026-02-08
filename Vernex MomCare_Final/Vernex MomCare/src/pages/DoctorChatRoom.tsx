import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, Send, User, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  sender: "doctor" | "patient";
  content: string;
  time: string;
}

const mockConversation: ChatMessage[] = [
  {
    id: "1",
    sender: "patient",
    content: "Doctor, I’ve been feeling mild back pain.",
    time: "10:30 AM",
  },
  {
    id: "2",
    sender: "doctor",
    content: "That can be normal. Make sure you rest and stay hydrated.",
    time: "10:32 AM",
  },
];

export default function DoctorChatRoom() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>(mockConversation);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: "doctor",
        content: input,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setInput("");
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/doctor/chat")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-semibold">
              Patient Chat
            </h1>
            <p className="text-sm text-muted-foreground">
              Patient ID: {patientId}
            </p>
          </div>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden">

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-3",
                    msg.sender === "doctor" && "flex-row-reverse"
                  )}
                >
                  {/* Avatar */}
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    {msg.sender === "doctor" ? (
                      <Stethoscope className="h-4 w-4 text-primary" />
                    ) : (
                      <User className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-3 max-w-[70%]",
                      msg.sender === "doctor"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-accent rounded-tl-sm"
                    )}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-[10px] mt-1 opacity-70">
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="border-t p-4 flex gap-2">
            <Input
              placeholder="Message patient..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button onClick={handleSend} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>

        </Card>
      </div>
    </DashboardLayout>
  );
}
