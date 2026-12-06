// cap add android 뒤에 한 번 실행: 세로 화면 고정
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'android/app/src/main/AndroidManifest.xml';
let x = readFileSync(f, 'utf8');
if (!x.includes('android:screenOrientation')) {
  x = x.replace('android:name=".MainActivity"', 'android:name=".MainActivity"\n            android:screenOrientation="portrait"');
  writeFileSync(f, x);
  console.log('세로 화면 고정 완료');
} else console.log('이미 설정되어 있어요');
