// Example Next.js client connection code for LiveKit

import { connect } from "livekit-client";
import axios from "axios";

export default async function connectLiveKit() {
  const { data } = await axios.get("/api/livekit-token");
  const token = data.token;

  const room = await connect("wss://example.com", token);

  console.log("Connected to room:", room.name);

  return room;
}
