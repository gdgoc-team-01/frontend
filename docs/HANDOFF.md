# Current Development Handoff

## Current Goal

게시글 목록과 카드 UI를 디자인에 맞게 다듬는 중이다. 마지막 요청은 카드 이미지 옆 `contents`가 남은 너비를 채우도록 수정하는 것이었으며 코드 반영 완료, 실제 화면 검증은 미실시다. 2026-11-13 기준.

## Completed

- `src/features/posts/screens/PostListScreen.tsx`: 바깥 SafeAreaView, 상단 제목·검색·작성 버튼, 하단 카테고리·FlatList 구조로 분리. 제목과 카테고리는 고정하고 목록만 스크롤하도록 구성.
- 검색 버튼으로 입력창 토글, 스토어 게시글의 제목·내용을 로컬 검색. 카테고리와 검색을 함께 적용하며 빈 결과 안내 제공. 작성 버튼은 `/posts/create`로 이동.
- `src/features/posts/types.ts`: `PostFilter = "all" | PostKind`와 `postFilterLabels`를 export. 목록과 카드에서 라벨 재사용.
- `src/features/posts/components/PostCard.tsx`: 사용자가 이미지·제목·설명·화살표 레이아웃을 작업함. 구역·시간·유형을 각각 Text로 분리하고 그 사이에 View 구분선 추가(너비 1, 높이 12, gap 8).
- 마지막 변경: 카드 `contents`에 `flex: 1`, `minWidth: 0` 추가. 이미지 너비 88과 카드 gap 28을 제외한 남은 너비 사용.
- 기존 작업: `(tabs)`의 홈·게시글·채팅·마이페이지, 홈 샘플 지도·구역별 바텀시트, Zustand 게시글 스토어. 등록 화면은 제목만 있는 임시 화면.

## Decisions

- 사용자 수정 중인 디자인 값과 작업 트리를 보존한다. 목록과 카드 스타일은 대화 중에도 변경됐으므로 수정 전 현재 파일을 다시 읽을 것.
- 카테고리는 전체·찾아요·주웠어요. `postKindLabels`의 분실·습득과 별도로 유지.
- 이미지와 아이콘은 임시 구현. 카드 이미지는 sample-map.jpg를 88×88, contain으로 표시. 실제 벡터 아이콘 교체는 추후 작업.
- 이전 handoff에 기록된 `Link asChild` 배열 스타일 런타임 문제는 이번 세션에서 검증하지 않음. 현재 카드 Pressable은 `style={styles.card}` 사용.

## Remaining

- 실제 화면에서 카드 contents 너비, 화살표 정렬, 긴 제목·설명·시간의 넘침 여부 확인.
- 필터 3개의 표시 및 최종 너비 균등 여부 확인. 전체만 표시되거나 글자 길이에 따라 너비가 달라 보인다는 사용자 보고가 있었음.
- 기존 홈 구역 선택 색상과 바텀시트 드래그·해제 시 접기·등록 이동은 기기 검증 필요. 이전 간격 리뷰는 요청 없이 확대 수정하지 말 것.

## Issues

- 필터에 width: 0/minWidth: 0 및 명시적 flex 속성을 시도했으나 실제 해결 여부 미확인. 현재 파일은 사용자 편집으로 `filter: { flex: 1, ... }` 상태이며 width/minWidth/flexBasis와 부모 flexShrink는 없음. 해결됐다고 단정하지 말 것.
- 마지막 앱 코드 변경 후 `npx tsc --noEmit` 및 PostCard 대상 `git diff --check` 통과. 브라우저·실기기 QA와 lint는 미실시.
- 사용자 변경·미추적 파일이 다수 있음. 커밋·푸시는 하지 않음.

## Next Action

새 대화에서 `$resume-work` 후 현재 PostCard와 PostListScreen을 읽고, 카드의 남은 너비 채우기와 필터 균등 배치를 실제 화면에서 확인한다.
