# Adham Saeed — CV Website

موقع سيرة ذاتية متكامل بأسلوب Cyberpunk (أحمر نيون + أسود + فضي).

## المميزات

- **7 صفحات**: الرئيسية، نبذة، مهارات، خبرات، مشاريع، تعليم، تواصل
- **ثنائي اللغة** (عربي/إنجليزي) مع تبديل تلقائي RTL/LTR
- **Dark / Light mode** (Light theme = Silver Mirror)
- **أنيميشن غنية**: Particles، Glitch، Typed text، AOS scroll-reveal، 3D tilt، Custom cursor
- **PDF download** للسيرة الذاتية
- **نموذج تواصل** عبر Formspree
- **Responsive** كامل + Accessibility
- **SEO**: Meta tags، Open Graph، JSON-LD structured data

## كيف تعدّل بياناتك؟

كل البيانات في ملف واحد فقط:

```
assets/data/data.js
```

افتحه بأي محرر نصوص (Notepad، VS Code...) وعدّل القيم. سيتحدث الموقع تلقائياً.

### لتغيير الألوان

في `assets/css/base.css`، عدّل المتغيرات في `:root`:

```css
--accent: #ff003c;       /* الأحمر النيون */
--accent-bright: #ff2d55;
--accent-dim: #c00012;
```

### لإضافة صورتك الشخصية

ضع ملف صورة باسم `profile.jpg` داخل مجلد `assets/img/`.

### لتفعيل نموذج التواصل

1. اذهب إلى [formspree.io](https://formspree.io) وأنشئ حساب
2. أنشئ نموذجاً جديداً واحصل على الـID
3. افتح `assets/data/data.js`
4. استبدل `YOUR_FORM_ID` بالـID الخاص بك في السطر:
   ```js
   formspreeId: "YOUR_FORM_ID",
   ```

## التشغيل محلياً

افتح `index.html` مباشرة في المتصفح، أو شغل خادماً محلياً:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve
```

ثم افتح `http://localhost:8000`

## النشر على GitHub Pages

1. أنشئ مستودعاً على GitHub
2. ارفع كل الملفات
3. اذهب إلى Settings → Pages
4. اختر Branch: `main` وFolder: `/root`
5. احفظ، وانتظر دقائق — ستحصل على رابط الموقع

## اختصارات لوحة المفاتيح

- `T` — تبديل الثيم (Dark/Light)
- `L` — تبديل اللغة (AR/EN)
- `Esc` — إغلاق النوافذ المنبثقة

## التقنيات

- HTML5 / CSS3 / JavaScript (Vanilla, no build step)
- خطوط Google: JetBrains Mono + Tajawal
- لا dependencies خارجية — كل شيء self-contained

---

© Adham Saeed Fahmy Shehata Mohamed — Marketing Specialist
