// Next.js API route generating LiveKit tokens

import { AccessToken } from "livekit-server-sdk";

export default function handler(req, res) {
  const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: "user-" + Math.random(),
  });

  at.addGrant({
    roomJoin: true,
    room: "my-room",
  });

  const token = at.toJwt();

  res.status(200).json({ token });
}
