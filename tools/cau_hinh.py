"""Mã hóa cấu hình gia đình (AES-GCM 256 bit).
  python3 cau_hinh.py tao   <khoa.txt>                       tạo khóa mới (nếu chưa có)
  python3 cau_hinh.py khoa  <gia-dinh.json> <khoa.txt> <cau-hinh.js>   mã hóa
  python3 cau_hinh.py mo    <cau-hinh.js> <khoa.txt>          in nội dung đã giải mã
Tên thật (tn) trong file json gốc tự bị bỏ khi mã hóa; file json gốc KHÔNG được đưa lên GitHub."""
import sys,os,json,base64,re
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
b=lambda x:base64.urlsafe_b64encode(x).decode().rstrip('=');u=lambda s:base64.urlsafe_b64decode(s+'='*(-len(s)%4))
a=sys.argv
if a[1]=='tao':
    if os.path.exists(a[2]):sys.exit('đã có khóa')
    open(a[2],'w').write(b(os.urandom(32))+'\n');os.chmod(a[2],0o600)
elif a[1]=='khoa':
    J=json.load(open(a[2],encoding='utf8'));J.pop('ghichu',None);[x.pop('tn',None) for x in J['be']];d=json.dumps(J,ensure_ascii=False,separators=(',',':')).encode();d+=b' '*(1024-len(d)%1024);iv=os.urandom(12)
    open(a[4],'w').write('/* cấu hình gia đình, đã mã hóa AES-GCM; chỉ có biệt danh và năm sinh, không có tên thật. Tạo bằng tools/cau_hinh.py */\nconst CFG_ENC="'+b(iv+AESGCM(u(open(a[3]).read().strip())).encrypt(iv,d,None))+'",CFG_K="'+open(a[3]).read().strip()+'";\n')
elif a[1]=='mo':
    e=u(re.search(r'"([\w-]+)"',open(a[2]).read())[1]);print(AESGCM(u(open(a[3]).read().strip())).decrypt(e[:12],e[12:],None).decode().strip())
