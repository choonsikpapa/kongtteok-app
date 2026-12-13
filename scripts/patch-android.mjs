// cap add android 뒤에 한 번 실행: 세로 화면 고정
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'android/app/src/main/AndroidManifest.xml';
let x = readFileSync(f, 'utf8');
if (!x.includes('android:screenOrientation')) {
  x = x.replace('android:name=".MainActivity"', 'android:name=".MainActivity"\n            android:screenOrientation="portrait"');
  writeFileSync(f, x);
  console.log('세로 화면 고정 완료');
} else console.log('이미 설정되어 있어요');

// 고정 서명: KT_KEYSTORE 환경 변수가 있으면 디버그 APK를 항상 같은 열쇠로 서명해요 (덮어 설치 가능, 데이터 유지)
{
  const g = 'android/app/build.gradle';
  let b = readFileSync(g, 'utf8');
  if (process.env.KT_KEYSTORE && !b.includes('KT_KEYSTORE')) {
    b = b.replace(/android\s*\{/, `android {
    signingConfigs {
        debug {
            storeFile file(System.getenv("KT_KEYSTORE"))
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
    }`);
    writeFileSync(g, b);
    console.log('고정 서명 설정 완료');
  }
}
