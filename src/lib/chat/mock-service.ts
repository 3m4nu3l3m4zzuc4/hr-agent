import type { ChatMessage, ChatResponse, ChatService } from "@/types/chat";
import {
  areaCostResponse,
  employeeListResponse,
  fallbackResponse,
  totalCostResponse,
  vacationBalanceResponse,
} from "./responses";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export class MockChatService implements ChatService {
  async sendMessage(
    message: string,
    _history: ChatMessage[]
  ): Promise<ChatResponse> {
    await delay(800 + Math.floor(Math.random() * 700));

    const text = normalize(message);

    if (text.includes("errore simulato")) {
      throw new Error("Errore simulato durante la consultazione dei dati HR.");
    }

    if (text.includes("area") || text.includes("confronta")) {
      return { message: areaCostResponse };
    }

    if (text.includes("costo complessivo") || text.includes("costi totali") || text.includes("costo del personale")) {
      return { message: totalCostResponse };
    }

    if (text.includes("ferie") || text.includes("saldo ferie")) {
      return { message: vacationBalanceResponse };
    }

    if (text.includes("dipendenti") || text.includes("personale")) {
      return { message: employeeListResponse };
    }

    return { message: fallbackResponse };
  }
}

export const chatService: ChatService = new MockChatService();
