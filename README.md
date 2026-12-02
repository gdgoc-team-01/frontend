# 호반우레이더

## 팀 UI 미리보기

`EXPO_PUBLIC_USE_MOCK_API=true`를 설정하면 샘플 게시글, 채팅방, 메시지, 알림으로 앱을 둘러볼 수 있습니다. 첫 화면에서 **UI 미리보기 시작**을 누릅니다. Google 로그인과 서버 연결 없이 확인할 수 있으며, 미리보기에서 작성·수정·삭제한 게시글은 앱을 다시 시작하면 초기화됩니다. 게시글 상세 사진은 앱에 포함된 예시 에셋으로 표시됩니다.

로컬 웹에서 실행합니다.

```sh
EXPO_PUBLIC_USE_MOCK_API=true npm run web
```

팀 공유용 웹 빌드를 생성합니다.

```sh
EXPO_PUBLIC_USE_MOCK_API=true npx expo export --platform web
```

CI에서 팀 공유용 빌드를 만들 때도 같은 환경 변수를 빌드 전에 설정합니다. 실제 API를 사용하는 빌드에서는 변수를 설정하지 않거나 `false`로 설정합니다. 값을 바꾼 뒤에는 개발 서버를 다시 시작하거나 빌드를 다시 생성합니다.
