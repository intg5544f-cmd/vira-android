# VIRA 3.0 — Android / GitHub Actions Starter

این مخزن، بسته وب VIRA 3.0 را با Capacitor در یک پوسته اندرویدی قرار می‌دهد و با GitHub Actions فایل APK آزمایشی می‌سازد.

## ساخت APK در GitHub

1. یک repository جدید در GitHub بسازید.
2. محتویات این ZIP را در ریشه repository بارگذاری کنید (فایل ZIP را در GitHub آپلود نکنید؛ ابتدا آن را Extract کنید).
3. مطمئن شوید فایل `source/VIRA_3.0_Starter.zip` داخل repository قرار دارد.
4. به زبانه **Actions** بروید.
5. گردش‌کار **Build VIRA Android APK** را انتخاب کنید و روی **Run workflow** بزنید. همچنین با push به شاخه `main` و تغییر فایل‌های منبع، خودکار اجرا می‌شود.
6. پس از پایان موفق، وارد اجرای workflow شوید و از بخش **Artifacts** فایل `VIRA-Android-debug-APK` را دریافت کنید.

## ساخت محلی

پیش‌نیازها: Node.js 22، Java 21، Android SDK و ابزار `unzip`.

```bash
npm install
npm run build:android
cd android
./gradlew assembleDebug
```

خروجی APK:

`android/app/build/outputs/apk/debug/app-debug.apk`

## شناسه برنامه

- نام: `VIRA`
- شناسه اندروید: `com.vira.life`

برای انتشار در Google Play باید نسخه release را با کلید امضای اختصاصی امضا کنید. APK این گردش‌کار **debug و برای تست** است، نه نسخه نهایی انتشار.

## نکات مهم پیش از انتشار

- این بسته، وب‌اپ موجود را در پوسته Android/Capacitor قرار می‌دهد؛ به‌تنهایی قابلیت‌های سمت سرور ایجاد نمی‌کند.
- اتصال backend، Google OAuth، ایمیل، پرداخت دستی، نقش‌ها و AI واقعی فقط در صورتی کار می‌کنند که سرویس‌های مربوطه در پروژه و سرور پیاده‌سازی و پیکربندی شده باشند.
- کلیدهای API و رمزهای سرور را داخل مخزن GitHub یا فایل‌های اپلیکیشن قرار ندهید؛ آن‌ها باید در سمت سرور نگهداری شوند.
- قبل از انتشار عمومی، ورود، ذخیره‌سازی، مسیرهای برگشت OAuth، سیاست حریم خصوصی و عملکرد روی چند دستگاه واقعی را آزمایش کنید.

## ساختار

```text
.
├── .github/workflows/android-apk.yml
├── scripts/build-android.mjs
├── source/VIRA_3.0_Starter.zip
├── capacitor.config.json
├── package.json
└── README.md
```
