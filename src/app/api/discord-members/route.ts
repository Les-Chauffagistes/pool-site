import { DISCORD_INVITE_CODE } from "@/app/constants/columns";

export async function GET() {
  try {
    const response = await fetch(
      `https://discord.com/api/v10/invites/${DISCORD_INVITE_CODE}?with_counts=true`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) {
      return Response.json({ memberCount: null }, { status: 502 });
    }

    const { approximate_member_count: memberCount } = await response.json();
    if (!Number.isSafeInteger(memberCount) || memberCount < 0) {
      return Response.json({ memberCount: null }, { status: 502 });
    }

    return Response.json({ memberCount });
  } catch {
    return Response.json({ memberCount: null }, { status: 502 });
  }
}
