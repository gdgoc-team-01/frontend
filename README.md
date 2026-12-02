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

## 팀 설치용 앱 미리보기

EAS `preview` 프로필은 목 데이터 모드를 켜고 내부 배포용 앱을 빌드합니다. Expo 계정 로그인 후 첫 빌드에서 팀 Expo 프로젝트를 연결하고 앱 식별자와 서명을 설정합니다.

```sh
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

Android 팀원은 빌드 완료 후 표시되는 링크에서 APK를 설치할 수 있습니다. iOS 실기기에서는 Apple Developer 팀 계정과 테스트 기기 등록이 필요합니다. `device:create`가 제공하는 링크로 팀 기기를 등록한 다음 iOS 빌드를 실행합니다.

```sh
npx eas-cli@latest device:create
npx eas-cli@latest build --platform ios --profile preview
```
