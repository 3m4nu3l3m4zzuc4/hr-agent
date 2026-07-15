export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: Date;
}

export interface ChatResponse {
  message: string;
}

export interface ChatService {
  sendMessage(
    message: string,
    history: ChatMessage[]
  ): Promise<ChatResponse>;
}
