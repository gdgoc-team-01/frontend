# 호반우레이더 — Product Specification

## Overview

- Team: Fetch / GDG
- Project name: 크누 찾아
- Service name: 호반우레이더
- Audience: 경북대학교 구성원
- Purpose: 분실·습득 정보를 한곳에 모으고 관련 게시글을 AI로 추천해 사용자 간 연결을 돕는다.
- Pain point: 에브리타임 등 일반 커뮤니티에서는 게시글이 묻히고, 양측이 직접 지속 검색해야 한다.

## MVP

1. 캠퍼스 벡터 지도 기반 구역별 분실/습득 게시글 개수 및 목록 조회.
2. 게시글 작성 시 반대 유형 게시글을 AI로 사전 검색, 후보 추천.
3. 후보 선택 시 채팅으로 연결하여 물품 확인 및 인계 협의.
4. 후보가 없으면 입력 내용을 재사용해 게시글 등록.
5. 새 글 등록 후 관련 기존 글 작성자에게 매칭 알림.
6. 로그인 및 경북대 이메일 인증 검토 중 — 최종 방식 미확정.

## Post input

| Field           | Lost                                       | Found                       |
| --------------- | ------------------------------------------ | --------------------------- |
| Text            | required                                   | optional                    |
| Image           | optional reference                         | required                    |
| Time            | interval: last possessed → noticed missing | single discovered timestamp |
| Location        | map pin coordinate, private                | map pin coordinate, private |
| Public location | mapped campus zone                         | mapped campus zone          |

## Matching

- Core: lost text ↔ found image via CLIP/SigLIP or equivalent VLM.
- Auxiliary ranking: distance between private coordinates and interval-to-point time relationship.
- Lost reference photo is not used for baseline AI matching.
- Consider foreground object detection/segmentation and visual grounding for quality improvements.
- Sensitive image contents (IDs, QR, student cards) require detection/masking (e.g., OCR/object detection).
- AI only recommends candidates; ownership is verified between users in chat.

## Privacy and safety

- Never expose exact pins or detailed place descriptions publicly.
- Publicly show campus zone only (e.g., 공대 구역).
- Location matching and zone mapping occur on trusted backend; frontend must not leak raw location through public payloads.
- Do not infer ownership from a location match alone.
- Image masking should occur before publication or delivery of public media; specify safe handling of originals with BE/AI.

## UX flow

Map/board → post type selection → form → AI candidate list → (candidate → chat) OR (no candidate → publish) → later matching notification → chat.

## Unresolved decisions

- Campus zone boundaries and IDs.
- Authentication/session and email verification details.
- API schemas, chat transport, push notification infrastructure.
- Figma screens/design tokens and map vector asset format.
- Found-item custody/handoff policy, moderation and retention.
- AI score threshold, ranking and fallback behavior.
