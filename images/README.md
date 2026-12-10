# 앱 기본 이미지 폴더

이 폴더에 그림을 올리면, 앱을 켤 때 자동으로 받아서 **앱 기본 이미지**로 써요.
새 APK를 만들 필요도, 게임을 다시 업데이트할 필요도 없어요.

## 규칙

- 파일 이름 = 칸 이름 (아래 표). 예: `m_sleep.png` → '잠' 칸
- 형식: PNG(추천, 투명 배경), GIF(움직이는 GIF 가능), WEBP, JPG
- 한 장짜리 그림 → 칸에 맞는 2장 움직임을 자동으로 만들어요
- 2장짜리(같은 크기 2장을 가로로 붙인 그림, 가운데에 빈 줄) → 그대로 2장 움직임
- 그림을 바꾸려면 같은 이름으로 다시 올리면 돼요. 지우면 앱에서도 빠져요.
- **`base.png` 하나만 올려도** 기쁨·먹기·잠·운동·공부·씻기·슬픔·아픔에 그 그림으로 만든 움직임이 자동으로 들어가요.
- 동작 칸 그림(예: `m_eat.png`)을 따로 올리면 그 동작은 그 그림을 써요.
- 단, 진화 형태(`f_...`)나 성장 단계(`g_...`) 그림이 있으면 그 모습일 때는 그 그림이 모든 행동에 나와요 (동작 칸 그림보다 먼저).
- 사용자가 앱에서 직접 넣은 그림이 있으면 그게 먼저 보여요.

## 칸 이름

**방 배경 (넣으면 기본 방 대신 쓰여요)**

| 파일 이름 | 칸 |
|---|---|
| `bg.png` | 방 배경 |

**동작**

| 파일 이름 | 칸 |
|---|---|
| `base.png` | 기본 |
| `m_joy.png` | 기쁨 |
| `m_eat.png` | 먹기 |
| `m_sleep.png` | 잠 |
| `m_exercise.png` | 운동 |
| `m_study.png` | 공부 |
| `m_wash.png` | 씻기 |
| `m_sad.png` | 슬픔 |
| `m_sick.png` | 아픔 |

**성장 단계 (기본 대신 쓰여요)**

| 파일 이름 | 칸 |
|---|---|
| `g_baby.png` | 아기 |
| `g_child.png` | 어린이 |
| `g_adult.png` | 성체 |

**진화 형태 (성장 단계 대신 쓰여요)**

| 파일 이름 | 칸 |
|---|---|
| `f_cheonghak.png` | 청학동 |
| `f_gibon.png` | 기본 |
| `f_jangnan.png` | 장난꾸러기 |
| `f_glutton.png` | 먹보 |
| `f_fit.png` | 헬스 |
| `f_smart.png` | 똑똑 |
| `f_sleepy.png` | 잠꾸러기 |
| `f_insa.png` | 인싸 |
| `f_neat.png` | 깔끔 |
| `f_wild.png` | 야생 |
| `f_artist.png` | 예술가 |
| `f_grumpy.png` | 까칠 |
| `f_gourmet.png` | 미식가 |
| `f_chatter.png` | 수다쟁이 |
| `f_explorer.png` | 탐험가 |
| `f_chef.png` | 요리사 |
| `f_dreamer.png` | 꿈나라 |
| `f_spoiled.png` | 응석쟁이 |
| `f_zen.png` | 명상가 |
| `f_idol.png` | 아이돌 |
| `f_athlete.png` | 운동선수 |
| `f_doctor.png` | 박사 |
| `f_perfect.png` | 완벽 |

**진화 형태**

| 파일 이름 | 칸 |
|---|---|
| `f_cheonghak.png` | 청학동 (어린이) |
| `f_gibon.png` | 그냥춘 (어린이) |
| `f_jangnan.png` | 장난꾸러기 (어린이) |
| `f_daehak.png` | 대학생 (성체) |
| `f_buddha.png` | 붓다춘 (성체) |
| `f_chungu.png` | 춘구마 (성체) |
| `f_yagu.png` | 야구춘 (성체) |
| `f_bath.png` | 배쓰춘 (성체) |
