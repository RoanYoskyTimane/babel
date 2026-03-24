const API_BASE = "http://localhost:8080/api/v1/notes";

export interface Note {
  fileName: string;
  content: string;
}

export interface GrammarCheckResult {
  matches: Array<{
    message: string;
    offset: number;
    length: number;
    replacements: Array<{ value: string }>;
  }>;
}

export const noteService = {
  async getAllNotes(): Promise<Note[]> {
    const response = await fetch(API_BASE);
    if (!response.ok) throw new Error("Failed to fetch notes");
    return response.json();
  },

  async createNote(fileName: string, content: string): Promise<Note> {
    const response = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName, content }),
    });
    if (!response.ok) throw new Error("Failed to create note");
    return response.json();
  },

  async updateNote(fileName: string, content: string): Promise<Note> {
    const response = await fetch(`${API_BASE}/${fileName}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    if (!response.ok) throw new Error("Failed to update note");
    return response.json();
  },

  async renderNote(fileName: string): Promise<string> {
    const response = await fetch(`${API_BASE}/${fileName}/render`);
    if (!response.ok) throw new Error("Failed to render note");
    return response.text();
  },

  async grammarCheck(fileName: string): Promise<GrammarCheckResult> {
    const response = await fetch(`${API_BASE}/${fileName}/grammar-check`);
    if (!response.ok) throw new Error("Failed to check grammar");
    return response.json();
  },

  getDownloadUrl(fileName: string): string {
    return `${API_BASE}/${fileName}/download`;
  },
};
