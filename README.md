# 일상회화 반복학습

한국어·중국어·일본어·영어·베트남어 일상회화 문장을 반복해서 듣는 학습 웹앱입니다. 개인 학습용입니다.

- `index.html` : 앱 화면 전체
- 단어·문장은 `index.html` 안의 `<script id="dj">`(JSON, 한 줄에 하나), 스페인어 추가분은 `id="ej"`, 소리 위치표는 맨 뒤 `id="spj"`에 있습니다. 줄을 끼워 넣거나 지우면 번호가 밀려 소리와 복습 기록이 어긋나니 끝에만 추가합니다.
- 음성은 언어팩 저장소(1~5)에 나눠 있고, 주소는 `index.html` 맨 위 `PACKS`에 있습니다.

문장은 직접 작성한 예문이며, 한국어·일본어·영어·베트남어 번역과 한글 발음 표기는 검수가 필요합니다.

## 출처·라이선스

- 영어·중국어 음성: Kokoro-82M (hexgrad, Apache-2.0)
- 일본어 음성 전부: VOICEVOX Nemo (여자 女声4, 남자 男声1). 약관 https://voicevox.hiroshiba.jp/nemo/term/ (기계학습에 쓰지 말 것). 낱말 악센트는 Kanjium(Uros O., CC BY-SA 4.0)에 맞춤. 소리 위치는 `index.html`의 `JN`
- 중국어 낱말 남자 소리(`E~I P~T _zh_m`, 위치는 `MZ`)와 다시 만든 202개(`4_zh`, `5_zh`): Kokoro-82M v1.1-zh (Apache-2.0)
- 베트남어 음성: Piper vi_VN-vais1000 (rhasspy / OHF-Voice, MIT), 원본 음성 데이터 VAIS-1000 (CC BY 4.0)
- 중국어 낱말 소리 상당수(`J K L M O X Y Z_zh`): 사람 녹음. [Audio-CMN](https://github.com/hugolpz/audio-cmn) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez. 자르고 크기·빠르기를 맞췄으며 고친 음성도 CC BY-SA 4.0
- 베트남어 낱말 378개(`HV`): 하노이 사람 녹음. Wikimedia Commons, Lingua Libre, Penn Zero MSSJ (CC0). 앱이 켜진 기기에서 직접 불러옴
- 베트남어 낱말 618개(`HVC`): 위 하노이 사람의 한 음절 녹음을 기기에서 이어 붙임 (CC0)
- 베트남어 남자 소리(`VM`)와 여자 소리 일부(`U_vi`): V-TTS (Valtec, CC BY-NC 4.0). **비상업용. 앱을 팔거나 광고를 붙이면 빼야 함**
- 베트남어 검사: `VNO`는 받아쓰기 또는 성조 높낮이 검사를 통과하지 못한 줄
- 새로 만든 소리(`J~T_vi`, `N~Q_*`): 베트남어 Piper vais1000, 중국어·스페인어 Kokoro-82M, 영어 Piper en_US-ljspeech(원본 LJ Speech, 퍼블릭 도메인). 글자로 찾는 표는 `index.html`의 `NWA`
- HSK 3.0 단어 목록: ivankra/hsk30 (MIT). 원자료는 중국 교육부 공표 자료이며, 해당 저장소가 elkmovie/hsk30, shawkynasr/HSK-official-Query-System(MIT)에서 가져온 것입니다.
- 단어 빈도 순서: wordfreq (Robyn Speer)
- 중국어 한 글자 단어 19개: 사람 녹음. [Audio-CMN](https://github.com/hugolpz/audio-cmn) (Chen Wang, Hugo Pierre Lopez, CC BY-SA 4.0). 무음을 자르고 소리 크기를 맞춰 이어 붙였으며, 고친 음성도 CC BY-SA 4.0입니다.
- 그 밖의 음성 파일은 위 모델로 만든 합성 음성입니다.

- 병음 자동완성 후보 단어: wordfreq (Robyn Speer, 소프트웨어 Apache-2.0, 데이터 CC BY-SA 4.0), 글자별 병음 pypinyin (MIT), 번체자 제외 OpenCC (Apache-2.0)
- 한국어 뜻 소리(`KOS`, `E~Z_ko_f_n`): Supertonic 3 (Open RAIL-M). 폰 음성은 파일이 없을 때만 씀
- 일상회화 낱말 목록(`dayWords`): 앱의 낱말을 단계별로 모아 자주 쓰는 순서(wordfreq)로 보여 줌
- 베트남어도 남자 목소리 선택 가능, 언어를 바꿔도 낱말 선택 유지, 안 들리던 짧은 낱말 일부 다시 녹음(3_vi_f)
- 베트남어 화면은 한글 발음을 처음부터 보여 줌. 짧은 낱말 일부는 V-TTS 북부 여자 목소리(NF)로 다시 만듦(`4_vi_f`, CC BY-NC 4.0, 비상업용)
- 오늘 학습 4지선다에 "모르겠어요" 추가(틀린 것처럼 복습에 다시 나옴), 맞힌 뒤 "찍어서 맞혔어요" 추가.
