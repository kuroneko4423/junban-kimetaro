export type RoomMode = "order" | "team" | "pairing" | "vote";

export interface OrderResultData {
  type: "order";
  order: string[];
}

export type ResultData = OrderResultData;

export interface RoomRow {
  id: string;
  title: string;
  mode: RoomMode;
  host_name: string | null;
  team_count: number | null;
  created_at: string;
  expires_at: string;
}

export interface RoomInsert {
  id: string;
  title: string;
  mode?: RoomMode;
  host_name?: string | null;
  team_count?: number | null;
  created_at?: string;
  expires_at?: string;
}

export interface ParticipantRow {
  id: string;
  room_id: string;
  name: string;
  created_at: string;
}

export interface ParticipantInsert {
  id?: string;
  room_id: string;
  name: string;
  created_at?: string;
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface ResultRow {
  id: string;
  room_id: string;
  result_data: Json;
  created_at: string;
}

export interface ResultInsert {
  id?: string;
  room_id: string;
  result_data: Json;
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      rooms: {
        Row: RoomRow;
        Insert: RoomInsert;
        Update: Partial<RoomRow>;
        Relationships: [];
      };
      participants: {
        Row: ParticipantRow;
        Insert: ParticipantInsert;
        Update: Partial<ParticipantRow>;
        Relationships: [
          {
            foreignKeyName: "participants_room_id_fkey";
            columns: ["room_id"];
            isOneToOne: false;
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
        ];
      };
      results: {
        Row: ResultRow;
        Insert: ResultInsert;
        Update: Partial<ResultRow>;
        Relationships: [
          {
            foreignKeyName: "results_room_id_fkey";
            columns: ["room_id"];
            isOneToOne: false;
            referencedRelation: "rooms";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
