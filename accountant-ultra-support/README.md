# accountant-ultra-support

موقع دعم فني وسياسة خصوصية لتطبيق **المحاسب ألترا**، جاهز للرفع على **GitHub Pages** أو أي استضافة static.

## محتوى المشروع

- `index.html`
- `privacy.html`
- `terms.html`
- `support.html`
- `delete-data.html`
- `assets/css/style.css`
- `assets/js/main.js`
- `assets/img/app_icon_512.png`

## بيانات التطبيق

- اسم التطبيق: المحاسب ألترا
- المطور: هاني حسن البخيتي
- الدولة: اليمن
- بريد التطبيق: `ccntntultra@gmail.com`
- بريد المطور: `hani20047@gmail.com`
- الهاتف / واتساب: `777704977`

## مهم قبل الرفع

ارفع **محتويات هذا المجلد نفسه** إلى المستودع، بحيث يكون ملف `index.html` في جذر المستودع مباشرة.

الصحيح:

```text
repository-root/
  index.html
  privacy.html
  terms.html
  support.html
  delete-data.html
  assets/
```

غير الصحيح:

```text
repository-root/
  accountant-ultra-support/
    index.html
```

## طريقة الرفع إلى GitHub Pages

### الطريقة الأسهل من موقع GitHub

1. أنشئ مستودعًا جديدًا باسم `accountant-ultra-support`.
2. افتح المستودع.
3. اختر `Add file` ثم `Upload files`.
4. ادخل إلى هذا المجلد:

   `accountant-ultra-support`

5. اسحب **كل الملفات والمجلدات التي بداخله** إلى GitHub.
6. اضغط `Commit changes`.
7. افتح `Settings`.
8. افتح قسم `Pages`.
9. في `Build and deployment` اختر:

   - `Source: Deploy from a branch`
   - `Branch: main`
   - `Folder: / (root)`

10. اضغط `Save`.
11. انتظر دقيقة أو دقيقتين حتى يتم نشر الموقع.

رابط الموقع سيكون عادة:

```text
https://USERNAME.github.io/accountant-ultra-support/
```

## طريقة الرفع بالأوامر

إذا أردت الرفع من الجهاز عبر Git:

```bash
git init
git add .
git commit -m "Initial release"
git branch -M main
git remote add origin https://github.com/USERNAME/accountant-ultra-support.git
git push -u origin main
```

ثم فعّل GitHub Pages من إعدادات المستودع كما في الخطوات السابقة.

## ملاحظات

- المشروع يعمل بدون React أو Laravel أو أي Framework.
- جميع الصفحات عربية و`RTL`.
- نموذج الدعم يستخدم `mailto` لفتح تطبيق البريد.
- الملف `.nojekyll` مضاف لتسهيل النشر على GitHub Pages.

