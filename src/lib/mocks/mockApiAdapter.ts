import { AxiosError, type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import { zoneFilters } from "@/features/posts/types";
import { previewChatMessages, previewChatRooms, previewPosts, type PreviewPost } from "./previewData";

const posts = new Map(previewPosts.map((post) => [post.id, post]));
let nextPostId = Math.max(0, ...previewPosts.map(({ id }) => Number(id))) + 1;

function readPostForm(body: unknown, id: string, existing?: PreviewPost): PreviewPost | undefined {
  if (!(body instanceof FormData)) return undefined;

  const [kind] = body.getAll("kind");
  const [title] = body.getAll("title");
  const [description] = body.getAll("description");
  const [zone] = body.getAll("zoneLabel");
  const [encodedTime] = body.getAll("time");
  const zoneLabel = zoneFilters.find((candidate) => candidate === zone);
  if (typeof title !== "string" || !title.trim() || !zoneLabel || zoneLabel === "all" || typeof encodedTime !== "string") {
    return undefined;
  }

  let time: unknown;
  try {
    time = JSON.parse(encodedTime);
  } catch {
    return undefined;
  }
  if (!time || typeof time !== "object") return undefined;

  const hasImage = body.getAll("image").length > 0 || !!existing?.imageUrl;
  const base = {
    id,
    title,
    zoneLabel,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    status: existing?.status ?? "incomplete" as const,
    ...(hasImage && { imageUrl: `/api/posts/${id}/image` }),
  };

  if (kind === "found" && hasImage && "foundAt" in time && typeof time.foundAt === "string") {
    return {
      ...base,
      kind,
      ...(typeof description === "string" && { description }),
      time: { foundAt: time.foundAt },
    };
  }

  if (
    kind === "lost" && typeof description === "string" && description.trim() &&
    "lastSeenAt" in time && typeof time.lastSeenAt === "string" &&
    "noticedMissingAt" in time && typeof time.noticedMissingAt === "string"
  ) {
    return { ...base, kind, description, time: { lastSeenAt: time.lastSeenAt, noticedMissingAt: time.noticedMissingAt } };
  }

  return undefined;
}

function reply(config: InternalAxiosRequestConfig, status: number, data?: unknown): AxiosResponse<unknown> {
  const response = { config, status, statusText: "", headers: {}, data };
  if (status >= 400) throw new AxiosError("Preview API request failed", undefined, config, undefined, response);
  return response;
}

export const mockApiAdapter: AxiosAdapter = async (config) => {
  const path = config.url?.split("?")[0] ?? "";
  const method = config.method;

  if (method === "get" && path === "/csrf") {
    return reply(config, 200, { headerName: "X-CSRF-TOKEN", token: "ui-preview" });
  }
  if (method === "get" && path === "/api/posts") {
    return reply(config, 200, [...posts.values()]);
  }
  if (method === "post" && path === "/api/posts") {
    const post = readPostForm(config.data, String(nextPostId));
    if (!post) return reply(config, 400);
    nextPostId++;
    posts.set(post.id, post);
    return reply(config, 201, post);
  }

  const postId = /^\/api\/posts\/(\d+)$/.exec(path)?.[1];
  if (postId) {
    const post = posts.get(postId);
    if (!post) return reply(config, 404);
    if (method === "get") return reply(config, 200, post);
    if (method === "put") {
      const updatedPost = readPostForm(config.data, postId, post);
      if (!updatedPost) return reply(config, 400);
      posts.set(postId, updatedPost);
      return reply(config, 200, updatedPost);
    }
    if (method === "delete") {
      posts.delete(postId);
      return reply(config, 204);
    }
  }

  if (method === "get" && path === "/api/chatrooms") {
    return reply(config, 200, previewChatRooms);
  }
  const roomId = /^\/api\/chatrooms\/(\d+)\/messages$/.exec(path)?.[1];
  if (method === "get" && roomId) {
    if (!previewChatRooms.some((room) => room.id === roomId)) return reply(config, 404);
    return reply(config, 200, previewChatMessages.filter((message) => message.roomId === roomId));
  }

  return reply(config, 501);
};
