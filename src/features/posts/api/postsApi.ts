import { getCsrfHeaders } from "@/features/auth/api/csrf";
import type { ImagePickerAsset } from "expo-image-picker";
import { Platform } from "react-native";
import { apiClient } from "../../../lib/apiClient";
import { zoneFilterLabels, type PostKind, type PostSortOrder, type PublicPost, type ZoneLabel } from "../types";

export type PostListOptions = {
  kind?: PostKind;
  zoneLabel?: ZoneLabel;
  sort?: PostSortOrder;
};

export type PostWriteInput = {
  kind: PostKind;
  title: string;
  description: string;
  zoneLabel?: ZoneLabel;
  time?: PublicPost["time"];
  image: ImagePickerAsset | null;
};

type NativeFormData = FormData & {
  append(name: string, file: { uri: string; name: string; type: string }): void;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isZoneLabel(value: unknown): value is ZoneLabel {
  return (
    typeof value === "string" &&
    value !== "all" &&
    Object.prototype.hasOwnProperty.call(zoneFilterLabels, value)
  );
}

function invalidPostResponse(): Error {
  return new Error("Invalid posts response");
}

// Project Swagger's PostView onto the fields used by the public UI.
function parsePost(value: unknown): PublicPost {
  if (!isRecord(value)) throw invalidPostResponse();

  const { id, title, zoneLabel, createdAt, kind, description, time, status, imageUrl } = value;
  if (
    typeof id !== "string" ||
    typeof title !== "string" ||
    (zoneLabel != null && !isZoneLabel(zoneLabel)) ||
    (time != null && !isRecord(time))
  ) {
    throw invalidPostResponse();
  }

  const base: Pick<PublicPost, "id" | "title" | "zoneLabel" | "createdAt" | "status" | "hasImage"> = {
    id,
    title,
    ...(zoneLabel != null && { zoneLabel }),
    ...(typeof imageUrl === "string" && imageUrl.trim() !== "" && { hasImage: true }),
    ...(typeof createdAt === "string" && { createdAt }),
    ...((status === "incomplete" || status === "completed") && { status }),
  };

  const eventTime = time && Object.keys(time).length ? time : undefined;

  if (kind === "found") {
    const post = {
      ...base,
      kind: "found" as const,
      ...(typeof description === "string" && { description }),
    };
    if (!eventTime) return post;
    if (typeof eventTime.foundAt === "string") {
      return { ...post, time: { foundAt: eventTime.foundAt } };
    }
  }

  if (kind === "lost" && typeof description === "string") {
    const post = { ...base, kind: "lost" as const, description };
    if (!eventTime) return post;
    if (
      typeof eventTime.lastSeenAt === "string" &&
      typeof eventTime.noticedMissingAt === "string"
    ) {
      return {
        ...post,
        time: {
          lastSeenAt: eventTime.lastSeenAt,
          noticedMissingAt: eventTime.noticedMissingAt,
        },
      };
    }
  }

  throw invalidPostResponse();
}

export async function getPosts(
  { kind, zoneLabel, sort = "newest" }: PostListOptions = {},
  signal?: AbortSignal,
): Promise<PublicPost[]> {
  const { data } = await apiClient.get<unknown>("/api/posts", {
    params: { kind, zoneLabel, sort },
    signal,
  });
  if (!Array.isArray(data)) throw invalidPostResponse();
  return data.map(parsePost);
}

export async function getPost(
  postId: string,
  signal?: AbortSignal,
): Promise<PublicPost> {
  const { data } = await apiClient.get<unknown>(
    postPath(postId),
    { signal },
  );
  return parsePost(data);
}

function postPath(postId: string) {
  return `/api/posts/${encodeURIComponent(postId)}`;
}

export function getPostImageUrl(postId: string) {
  return apiClient.getUri({ url: `${postPath(postId)}/image` });
}

function createPostForm(input: PostWriteInput): FormData {
  const form = new FormData();
  form.append("kind", input.kind);
  form.append("title", input.title);
  form.append("description", input.description);
  if (input.zoneLabel) form.append("zoneLabel", input.zoneLabel);
  if (input.time) {
    const toUtc = (value: string) => value.endsWith("Z") ? value : new Date(value).toISOString();
    const time = "foundAt" in input.time
      ? { foundAt: toUtc(input.time.foundAt) }
      : {
          lastSeenAt: toUtc(input.time.lastSeenAt),
          noticedMissingAt: toUtc(input.time.noticedMissingAt),
        };
    form.append("time", JSON.stringify(time));
  }

  const image = input.image;
  if (image?.file) {
    form.append("image", image.file);
  } else if (image) {
    if (Platform.OS === "web") throw new Error("Image picker file is unavailable");

    // React Native supports URI-based file parts in addition to the web FormData types.
    (form as NativeFormData).append("image", {
      uri: image.uri,
      name: image.fileName || image.uri.split(/[/?#]/).filter(Boolean).at(-1) || "photo",
      type: image.mimeType || "application/octet-stream",
    });
  }

  return form;
}

export async function createPost(input: PostWriteInput): Promise<PublicPost> {
  const body = createPostForm(input);
  const headers = await getCsrfHeaders();
  const { data } = await apiClient.post<unknown>("/api/posts", body, {
    withCredentials: true,
    headers: { ...headers, "Content-Type": "multipart/form-data" },
  });
  return parsePost(data);
}

export async function updatePost(postId: string, input: PostWriteInput): Promise<PublicPost> {
  const body = createPostForm(input);
  const headers = await getCsrfHeaders();
  const { data } = await apiClient.put<unknown>(postPath(postId), body, {
    withCredentials: true,
    headers: { ...headers, "Content-Type": "multipart/form-data" },
  });
  return parsePost(data);
}

export async function deletePost(postId: string): Promise<void> {
  const headers = await getCsrfHeaders();
  await apiClient.delete(postPath(postId), { withCredentials: true, headers });
}
