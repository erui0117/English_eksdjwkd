// 암기장 설정. 이 파일만 고치면 단어 데이터를 어디서 읽을지 바꿀 수 있습니다.
window.VOCAB_CONFIG = {
  // Google 시트를 [파일 > 공유 > 웹에 게시]에서 CSV로 게시한 주소를 따옴표 안에 붙여 넣으세요.
  // 예: "https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?gid=0&single=true&output=csv"
  // 비워 두면 아래 LOCAL_CSV 파일을 읽습니다. 시트를 못 읽을 때도 이 파일로 대신 동작합니다.
  SHEET_CSV_URL: "",

  // index.html과 같은 폴더에 있는 단어 파일 이름
  LOCAL_CSV: "words.csv",

  // 화면 맨 위와 브라우저 탭에 보이는 제목
  TITLE: "수능 유의어·반의어 암기장"
};
