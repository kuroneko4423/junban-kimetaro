import type {
  OrderResultData,
  ParticipantRow,
  ResultRow,
  RoomMode,
  RoomRow,
} from "@/types/database";

export interface CreateRoomInput {
  title: string;
  mode: RoomMode;
  participants: string[];
}

export interface CreateRoomResponse {
  id: string;
}

export interface RoomWithParticipants {
  room: RoomRow;
  participants: ParticipantRow[];
}

export type { OrderResultData, ResultRow };
