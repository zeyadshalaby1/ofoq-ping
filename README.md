<p align="center">
  <img src="dashboard/public/ofoq_logo.png" alt="Ofoq Ping Logo" width="200" style="border-radius: 20px; box-shadow: 0 8px 24px rgba(200, 16, 46, 0.25);"/>
</p>

<h1 align="center">🚀 OFOQ Ping — أفق بينج</h1>
<p align="center">
  <strong>البوابة الذكية لربط وتكامل الواتساب مع نظام الدفع المباشر "أفق باي (Ofoq Pay)" ومساعد الذكاء الاصطناعي من Google Gemini</strong>
  <br />
  <em>Enterprise WhatsApp API Gateway Integrated with Ofoq Pay & Autonomous Gemini Agent Trainer</em>
</p>

<p align="center">
  <a href="#-مميزات-أفق-بينج">المميزات الرئيسية</a> •
  <a href="#-quick-start">التشغيل السريع</a> •
  <a href="#-نظام-تدريب-الوكلاء">نظام تدريب الوكلاء</a> •
  <a href="#-api-docs">API Reference</a> •
  <a href="#-tech-stack">البنية البرمجية</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.0.0--OfoqPing-d4af37.svg" alt="Ofoq Ping Version"/>
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License"/>
  <img src="https://img.shields.io/badge/Node-22_LTS-339933.svg" alt="Node"/>
  <img src="https://img.shields.io/badge/NestJS-11.x-E0234E.svg" alt="NestJS"/>
  <img src="https://img.shields.io/badge/Gemini-2.5--Flash-blue.svg" alt="Gemini"/>
  <img src="https://img.shields.io/badge/Ecosystem-Ofoq_Pay-c8102e.svg" alt="Ofoq Pay Ecosystem"/>
</p>

---

## 💡 ما هو أفق بينج (OFOQ Ping)؟

**أفق بينج (OFOQ Ping)** هو النظام البرمجي الرسمي المطور لإدارة قنوات اتصال الواتساب وربطها بنظام المدفوعات المباشر **أفق باي (Ofoq Pay)**. النظام مصمم لتمكين الأساتذة والمدرسين والمشروعات الناشئة في الوطن العربي من أتمتة الردود على الطلاب والعملاء وتلقي الإشعارات المالية الفورية أوتوماتيكياً.

النظام يضم قيمتين جوهريتين:
1. **بوابة واتساب ذكية متعددة الجلسات (Multi-Session REST API Gateway):** إرسال واستقبال الرسائل، والميديا، وتأكيدات عمليات الدفع عبر **أفق باي (Ofoq Pay)**.
2. **محرك تدريب أوتوماتيكي مستقل (Autonomous Gemini Agent Trainer):** يتيح لكل مدرس تصميم بوت مخصص باسمه وجنسه (راجل/ست) ومحتواه التدريبي، ليعمل في الخلفية بنسبة 100% ودون الحاجة لبقاء أي متصفح مفتوحاً!

---

## 🌟 مميزات أفق بينج بالتعاون مع أفق باي (Ofoq Pay)

| الميزة | الوصف | العائد لمشروعك |
| :--- | :--- | :--- |
| 💳 **Ofoq Pay Integration** | إرسال إشعارات الدفع والاشتراك والتحصيل تلقائياً للطلاب | راحة بال ماليّة كاملة ومباشرة لمحفظتك |
| 🤖 **Custom Bot Trainer** | تدريب وتخصيص البوت باسمه وجنسه ومحتواه التدريبي | بوت مخصص يعكس هويتك التعليمية |
| 🔄 **Background Auto-Reply** | رد أوتوماتيكي كامل في الخلفية دون الحاجة لفتح المتصفح | خدمة مستمرة ومستقرة 24/7 عبر الويب هوك |
| 🎭 **Egyptian Custom Profiles** | قوالب جاهزة بضغطة زر مثل (المبيعات نور 👩💼 / الدعم كريم 🎧) | جاهزية مسبقة لزيادة المبيعات وتحويل العملاء |
| 🛡️ **Secure Local Storage** | تشفير وحفظ كامل لبيانات الجلسات ومفاتيح الـ API محلياً | خصوصية تامة بنسبة 100% دون خوادم وسيطة |
| 🖥️ **Ultra-Premium Dashboard** | لوحة تحكم راقية بألوان الهوية الملوكية لأفق (قرمزي، أسود، ذهبي) | تجربة مستخدم مبهرة وسلسة للغاية |

---

## 🧠 نظام تدريب وكلاء الذكاء الاصطناعي (Gemini Bot Engine)

تتميز منصة **أفق بينج** بنظام تدريب ثوري يمكّن المدرسين والأكاديميات من صياغة شخصيات المساعدين الخاصة بهم:

### ⚙️ كيف يعمل في الخلفية؟
```mermaid
sequenceDiagram
    participant C as الطالب / العميل (واتساب)
    participant W as سيرفر أفق بينج
    participant G as Google Gemini API
    
    C->>W: رسالة واردة (مثال: "بكام الاشتراك وكيف أشحن عبر أفق باي؟")
    Note over W: فحص الجلسة والخصائص المخصصة<br/>(الاسم: نور، الجنس: أنثى، قالب مبيعات أفق)
    W->>G: إرسال سياق المحادثة + برومبت الهوية والتدريب
    G-->>W: الرد المقترح بالعامية المصرية وصيغة المؤنث
    W->>C: إرسال الرد التلقائي فوراً على الواتساب
```

> [!NOTE]
> **قراءة تفاصيل الجلسة ديناميكياً:**
> المساعد الذكي مزود بـ **ملتقط ذكي (Session Info Auto-Detector)** يقوم بالتقاط اسم العميل ورابط منصة أفق الخاص به من أول رسالة وحفظها في الـ JSON المخصص للجلسة لكي يخاطبه باسمه ورابطه طوال المحادثة كإجراء ترحيبي عالي الأداء!

---

## 🚀 التشغيل المباشر والسريع (Quick Start)

### 📌 متطلبات التشغيل
* **Node.js:** إصدار `22 LTS` أو أحدث.
* **قاعدة البيانات:** SQLite مدمجة تلقائياً (لا تتطلب أي تثبيت خارجي).

### 🛠️ خطوات التشغيل المحلي

```bash
# 1. استنساخ المستودع الرسمي لأفق
git clone https://github.com/zeyadshalaby1/ofoq-ping.git
cd ofoq-ping

# 2. تثبيت جميع الحزم والمكونات (NestJS + React Dashboard)
npm install

# 3. تشغيل الخادم والواجهة معاً في الخلفية
npm run dev
```

* **لوحة التحكم الملوكية لأفق بينج:** `http://localhost:2886`
* **المسارات البرمجية (REST API):** `http://localhost:2785/api`
* **توثيق Swagger التفاعلي للمطورين:** `http://localhost:2785/api/docs`

---

## 📡 أمثلة لاستخدام REST API لربط أفق باي (Ofoq Pay)

### 1. إنشاء جلسة واتساب جديدة
```bash
curl -X POST http://localhost:2785/api/sessions \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_OFOQ_API_KEY" \
  -d '{"name": "ofoq-pay-bot"}'
```

### 2. إرسال تأكيد مالي وتفعيل الاشتراك
```bash
curl -X POST http://localhost:2785/api/sessions/{sessionId}/messages/send-text \
  -H "Content-Type: application/json" \
  -H "X-API-Key: YOUR_OFOQ_API_KEY" \
  -d '{
    "chatId": "201012345678@c.us",
    "text": "تم استلام دفعتك بنجاح عبر أفق باي (Ofoq Pay)! 🎉 تم تفعيل المنصة والتطبيق الخاص بك في 11 دقيقة."
  }'
```

---

## ⚙️ البنية البرمجية والتقنيات المستخدمة (Tech Stack)

* **Runtime:** Node.js 22 LTS (استقرار وأداء ممتاز)
* **Backend Framework:** NestJS 11.x (بنية قوية قابلة للتوسع)
* **AI Model:** Google Gemini 2.5 Flash & Pro (أسرع نموذج ذكاء اصطناعي للردود التفاعلية)
* **WA Engine:** whatsapp-web.js (محاكي خفيف وسريع)
* **Frontend:** React + Vite (واجهة تحكم فائقة السرعة والأداء التفاعلي)
* **Database:** SQLite للتطوير والتشغيل السريع الافتراضي
* **ORM:** TypeORM لمرونة التعامل مع قواعد البيانات

---

## 📁 هيكلية المشروع (Project Directory Layout)

```
ofoq-ping/
├── src/
│   ├── main.ts                 # نقطة انطلاق سيرفر أفق بينج
│   ├── app.module.ts           # الوحدة البرمجية المركزية
│   ├── engine/                 # نظام تجريد واستقرار محرك الواتساب
│   └── modules/
│       ├── session/            # إدارة الجلسات والاتصال والرد التلقائي بالذكاء الاصطناعي
│       ├── settings/           # إعدادات الـ Gemini وتدريب الشخصيات
│       ├── webhook/            # إرسال أحداث الدفع والرسائل للخوادم
│       └── auth/               # الأمان والمصادقة بمفاتيح API Keys
├── dashboard/                  # لوحة التحكم التفاعلية الملوكية لأفق بينج (React + Vite)
└── docs/                      # التوثيق والمستندات المعمارية الشاملة
```

---

## 🤝 الحقوق والمساهمة (Copyrights & Contributions)

جميع الحقوق محفوظة لصالح **منظومة أفق (OFOQ Platform)** وفريق عمل **أفق باي (Ofoq Pay)**.

* **المطور والمشرف الرسمي:** [@zeyadshalaby1](https://github.com/zeyadshalaby1)
* **الموقع الرسمي لأفق:** [https://ofoq.site](https://ofoq.site)
* **التجربة المجانية:** [https://trail.ofoq.site](https://trail.ofoq.site)

---

<div align="center">

**OFOQ Ping — أفق بينج**  
*منصتك.. جمهورك.. فلوسك.. خليك أفق* 💙

[📖 التوثيق الكامل للمشروع](./docs/README.md) · [🔌 رابط التجربة والديمو](https://trail.ofoq.site) · [🐛 الإبلاغ عن مشكلة](https://github.com/zeyadshalaby1/ofoq-ping/issues)

<br/>

<sub>صنع بحب وشغف لتطوير رحلة التعليم الرقمي والحلول المالية الفورية في العالم العربي بواسطة فريق أفق المتميز 🌟</sub>

</div>
