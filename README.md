# 🧮 멋진 계산기 (Beautiful Calculator)

애니메이션과 모던한 디자인이 적용된 웹 계산기입니다.

## ✨ 주요 기능

- 🎨 **글래스모피즘 디자인**: 반투명한 유리 효과로 현대적인 UI 구현
- 🌈 **그라데이션 배경**: 아름다운 보라색 그라데이션과 떠다니는 버블 애니메이션
- ⚡ **부드러운 애니메이션**: 모든 버튼 클릭과 화면 전환에 자연스러운 애니메이션 적용
- ⌨️ **키보드 지원**: 마우스뿐만 아니라 키보드로도 조작 가능
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 환경에서 최적화
- 🧮 **기본 계산 기능**: 사칙연산, 퍼센트 계산, 소수점 지원

## 🎮 사용 방법

### 마우스 사용
- 화면의 버튼을 클릭하여 계산을 수행합니다
- `AC`: 모든 입력 초기화
- `DEL`: 마지막 입력 삭제
- `%`: 퍼센트 계산
- `=`: 계산 결과 표시

### 키보드 단축키
- `0-9`: 숫자 입력
- `.`: 소수점 입력
- `+`, `-`, `*`, `/`: 연산자 입력
- `Enter` 또는 `=`: 계산 실행
- `Backspace`: 마지막 입력 삭제
- `Escape`: 전체 초기화
- `%`: 퍼센트 계산

## 🚀 GitHub Pages 배포 방법

### 1. GitHub 저장소 생성
1. GitHub에 로그인합니다
2. 새 저장소를 생성합니다 (예: `calculator`)
3. 저장소를 public으로 설정합니다

### 2. 코드 업로드
```bash
# Git 초기화
git init

# 파일 추가
git add .

# 커밋
git commit -m "Initial commit: 멋진 계산기 웹사이트"

# 원격 저장소 연결 (본인의 GitHub 주소로 변경)
git remote add origin https://github.com/username/calculator.git

# 푸시
git branch -M main
git push -u origin main
```

### 3. GitHub Pages 활성화
1. GitHub 저장소 페이지로 이동
2. `Settings` 탭 클릭
3. 왼쪽 메뉴에서 `Pages` 클릭
4. **Source** 섹션에서:
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
5. `Save` 버튼 클릭

### 4. 배포 확인
- 몇 분 후 `https://username.github.io/calculator/` 주소로 접속 가능
- 배포 상태는 저장소의 Actions 탭에서 확인 가능

## 📁 프로젝트 구조

```
test/
├── index.html      # 메인 HTML 파일
├── style.css       # 스타일 및 애니메이션
├── script.js       # 계산기 로직
└── README.md       # 프로젝트 설명
```

## 🎨 디자인 특징

- **색상 테마**: 보라색 그라데이션 (#667eea → #764ba2)
- **애니메이션**:
  - 버블 떠오름 효과
  - 버튼 호버 및 클릭 애니메이션
  - 숫자 입력 시 슬라이드 인 효과
  - 리플 효과 (물결 효과)
- **반응형**: 480px 이하에서 모바일 최적화 레이아웃

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, Animations, Backdrop Filter
- **JavaScript (ES6+)**: Class 기반 객체지향 설계

## 📝 라이선스

이 프로젝트는 자유롭게 사용, 수정, 배포할 수 있습니다.

## 🌟 개선 아이디어

- [ ] 과학 계산기 모드 추가
- [ ] 계산 히스토리 기능
- [ ] 다크/라이트 테마 토글
- [ ] 더 많은 애니메이션 효과
- [ ] 음성 입력 지원

---

Made with ❤️ and lots of ✨ animations

