import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const userId = process.env.INSTAGRAM_USER_ID;

    if (!accessToken || !userId) {
      return NextResponse.json({ error: "Instagram not configured" }, { status: 500 });
    }

    const url = `https://graph.instagram.com/${userId}/media?fields=id,caption,media_url,permalink,media_type,thumbnail_url,timestamp,like_count,comments_count&access_token=${accessToken}&limit=20`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Instagram API error");
    }

    const data = await response.json();

    if (data.data) {
      for (const post of data.data) {
        await prisma.instagramPost.upsert({
          where: { id: post.id },
          update: {
            caption: post.caption || "",
            mediaUrl: post.media_url,
            permalink: post.permalink,
            mediaType: post.media_type,
            thumbnailUrl: post.thumbnail_url || null,
            timestamp: new Date(post.timestamp),
            likeCount: post.like_count || 0,
            commentCount: post.comments_count || 0,
          },
          create: {
            id: post.id,
            caption: post.caption || "",
            mediaUrl: post.media_url,
            permalink: post.permalink,
            mediaType: post.media_type,
            thumbnailUrl: post.thumbnail_url || null,
            timestamp: new Date(post.timestamp),
            likeCount: post.like_count || 0,
            commentCount: post.comments_count || 0,
          },
        });
      }
    }

    return NextResponse.json({ synced: data.data?.length || 0 });
  } catch (error) {
    console.error("Instagram sync error:", error);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
