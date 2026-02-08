import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

interface DoctorChatPatient {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  ongoing: boolean;
  unreadCount: number;
}

const initialChats: DoctorChatPatient[] = [
  {
    id: "p1",
    name: "Emily Johnson",
    lastMessage: "Thank you doctor, I feel better now.",
    time: "2m ago",
    ongoing: true,
    unreadCount: 2,
  },
  {
    id: "p2",
    name: "Sophia Williams",
    lastMessage: "Should I continue the supplements?",
    time: "1h ago",
    ongoing: true,
    unreadCount: 1,
  },
  {
    id: "p3",
    name: "Olivia Brown",
    lastMessage: "Appointment went well, thanks!",
    time: "Yesterday",
    ongoing: false,
    unreadCount: 0,
  },
];

export default function DoctorChat() {
  const navigate = useNavigate();
  const [chats, setChats] = useState<DoctorChatPatient[]>(initialChats);

  const handleOpenChat = (patientId: string) => {
    // Mark as read
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === patientId
          ? { ...chat, unreadCount: 0 }
          : chat
      )
    );

    navigate(`/doctor/chat/${patientId}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Patient Chats</h1>
          <p className="text-muted-foreground">
            Communicate with your patients
          </p>
        </div>

        {/* Chat List */}
        <div className="space-y-3">
          {chats.map((patient) => (
            <Card
              key={patient.id}
              onClick={() => handleOpenChat(patient.id)}
              className="cursor-pointer transition hover:shadow-md hover:border-primary"
            >
              <CardContent className="flex items-center justify-between p-4">

                {/* Left */}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <p className="font-medium leading-none">
                      {patient.name}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                      {patient.lastMessage}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xs text-muted-foreground">
                    {patient.time}
                  </span>

                  <div className="flex items-center gap-2">
                    {patient.ongoing && (
                      <Badge variant="secondary">Ongoing</Badge>
                    )}

                    {patient.unreadCount > 0 && (
                      <span className="
                        flex h-5 min-w-[20px] items-center justify-center
                        rounded-full bg-primary px-1.5
                        text-[11px] font-medium text-primary-foreground
                      ">
                        {patient.unreadCount}
                      </span>
                    )}
                  </div>
                </div>

              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
