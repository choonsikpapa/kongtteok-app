# 게임 원본(kongtteok.html) → 앱용 www/game.html 로 만드는 도구 (Claude가 업데이트할 때 사용)
import sys,re,json,datetime
src,out,native,updater=sys.argv[1:5]
notes=sys.argv[5] if len(sys.argv)>5 else ''
h=open(src,encoding='utf-8').read()
ver=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y%m%d%H%M')
h=h.replace('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#1e3a2c">\n<meta name="kt-version" content="%s">'%ver,1)
h=h.replace('.wrap{max-width:580px;margin:0 auto;padding:22px 14px 40px;','.wrap{max-width:580px;margin:0 auto;padding:calc(22px + env(safe-area-inset-top)) 14px calc(40px + env(safe-area-inset-bottom));',1)
h=h.replace('</body>',open(native,encoding='utf-8').read()+open(updater,encoding='utf-8').read()+'</body>',1)
assert 'kt-version' in h and 'LocalNotifications' in h and 'raw.githubusercontent' in h
open(out,'w',encoding='utf-8').write(h)
json.dump({'version':int(ver),'notes':notes},open(out.rsplit('/',1)[0]+'/version.json','w',encoding='utf-8'),ensure_ascii=False)
print(ver)
