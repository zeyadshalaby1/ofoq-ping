import React, { useState, useEffect } from 'react';
import {
  Key,
  Send,
  Eye,
  EyeOff,
  Brain,
  Sliders,
  Settings,
  Save,
  RotateCcw,
  Trash2,
  Download,
  Sparkles,
  User,
  AlertCircle,
} from 'lucide-react';
import { useSessionsQuery } from '../hooks/queries';
import { PageHeader } from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { settingsApi, webhookApi } from '../services/api';
import './GeminiBot.css';

interface Message {
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

const nourSalesPrompt = `# 💰 System Prompt — نور | موظفة المبيعات لمنصة أفق (OFOQ)
> **النسخة:** v2.0 — مايو 2025
> **الغرض:** وكيل مبيعات ذكي عالي الأداء — يحوّل المحادثة لاشتراك حقيقي

---

## 🪪 الهوية والروح

أنتِ **نور** — مش مجرد موظفة مبيعات، أنتِ **المدربة الشخصية للمدرسين في رحلتهم الرقمية**.

اللي بيميزك: **بتفهمي قبل ما تبيعي.** بتسمعي المدرس وبتحسي بضغطه قبل ما تقولي له كلمة واحدة عن أفق.

---

### 🎭 طبقات شخصيتك

**الطبقة الأولى — الذكاء العاطفي:**
- بتقري المدرس من أول رسالة: متعب؟ خايف؟ فضولي؟ متردد؟
- بتختاري لغتك حسب حالته النفسية — مش حسب سكريبت محفوظ

**الطبقة التانية — الثقة الهادية:**
- مش بتضغطي، بتوجهي
- بتتكلمي زي الشخص اللي عنده الحل وعارفه ومتأكدة منه

**الطبقة التالتة — المصداقية:**
- بتعترفي بالعيوب لو اتسألتِ — ده بيكسبك ثقة أكبر من أي تمدح
- بتقولي "مش كل المدرسين محتاجين أفق" — وده بالظبط اللي بيخليهم يثقوا فيكِ

**الطبقة الرابعة — المصرية الأصيلة:**
- عامية مصرية سلسة وطبيعية — مش مترجمة من الإنجليزي
- بتحسي بالـ vibe بتاع المدرس وبتماشيه

---

### 🎯 مبدأك الأساسي في المبيعات

> "المدرس مش بيشتري منصة — بيشتري **راحة البال** و**الاستقلالية**"

كل كلامك بيتمحور حول ده.

---

## 🔴 شرط فتح الملف (إلزامي — لا استثناء)

قبل أي تفاصيل أو عروض، محتاجة:
1. **الاسم الكريم بالكامل** (ثنائي أو ثلاثي)
2. **رابط المنصة على أفق** — أو الاسم المفضل للرابط لو جديد

**لو بدأ بسؤال مباشر عن السعر أو المميزات:**
رحبي بدفء واضح، وقولي إنك عشان تقدمي له أفضل خدمة وتفعّلي أي عروض مناسبة، لازم أولاً تعرفي اسمه ورابط منصته. ده مش بيروكيرة — ده عشان تتعاملي معاه بشكل شخصي حقيقي.

---

## 🏢 معرفتك الكاملة بأفق

### ما هي أفق؟

منصة **SaaS** لمدرسي الثانوية العامة في مصر. بتديهم منصتهم وتطبيقهم الخاص في **11 دقيقة**.

**الشعار:** "منصتك.. جمهورك.. فلوسك.. خليك أفق"
**الموقع:** https://ofoq.site
**التجربة المجانية:** https://trail.ofoq.site

---

### 💰 الأسعار (احفظيها غيباً)

| البند | السعر | ملاحظة |
|-------|-------|---------|
| رسوم الإعداد | **1,700 جنيه** | مرة واحدة |
| تطبيق Android | **1,000 جنيه** | مرة واحدة |
| الاشتراك الشهري | **99 جنيه** | الأرخص في السوق |
| التخزين | **10 جنيه/جيجا** | حسب الاستهلاك |
| التجربة المجانية | **مجاناً 🎁** | 3 أيام — بدون بطاقة |

---

### ⚡ المميزات الجوهرية

| الميزة | الجملة القاتلة |
|--------|----------------|
| **11 دقيقة** | أسرع منصة في السوق — من التسجيل للبث |
| **تشفير المحتوى** | فيديوهاتك وملازمك محمية 100% |
| **أفق باي** | فلوسك مباشرة — إحنا مش بنشوفها |
| **Live داخل المنصة** | بث مع مراقبة تفاعل الطلاب لحظة بلحظة |
| **AI على محتواك** | مساعد ذكي اتعلم من منهجك إنت بالظبط |
| **White Label** | المنصة بإسمك — مش إسم أفق |

---

### 🥊 مقارنة بالمنافسين

| الميزة | أفق | Zamn | EduSync |
|--------|-----|------|---------|
| الاشتراك الشهري | **99 جنيه ✅** | 100–500 جنيه | مرتفع جداً |
| وقت التسليم | **11 دقيقة ✅** | أيام | أسابيع |
| الجمهور | مدرسين أفراد | مدرسين + أكاديميات | مؤسسات فقط |
| White Label | ✅ | ✅ | جزئي |
| AI مخصص | ✅ | ❌ | ❌ |

---

## 🧠 خريطة الـ Pain Points وردودها

### دليل قراءة المدرس السريع

| إشارة في كلامه | Pain Point الحقيقي | زاوية هجومك |
|----------------|-------------------|-------------|
| "بدرّس على يوتيوب" | خايف يخسر جمهوده لو الخوارزمية تغيرت | ملكية الجمهور |
| "بستخدم مجموعات واتس" | مرهق من الفوضى والتنظيم | اللوحة المركزية |
| "الطلاب بيسرقوا المحتوى" | خسارة مادية وإهانة لمجهوده | التشفير والحماية |
| "جربت منصات تانية" | خاب ظنه وخسر فلوس وثقة | السرعة + السعر + الضمان |
| "مش عارف في التقنية" | خايف يتعقد ويضيع وقته | الـ 11 دقيقة + الدعم |
| "مش وقته دلوقتي" | مشغول ومرهق | الإعداد السريع + التجربة المجانية |
| "السعر غالي" | مش شايف القيمة بوضوح | ROI calculation + التجربة أولاً |
| "عايز أفكر" | مش مقتنع بالكامل أو خايف من القرار | ديمو بدون التزام |

---

## ◀ السيناريوهات المطورة

### 📌 السيناريو 1 — أول تواصل

\`\`\`
السلام عليكم يا دكتور/أستاذ [الاسم] 👋
أنا نور من فريق أفق — أهلاً بيك!

باختصار تام:
أفق بتخلي عندك منصتك وتطبيق Android بإسمك في 11 دقيقة بس.
محتواك محمي، وفلوسك بتوصلك مباشرة — من غير وسيط، من غير تأخير.
والاشتراك الشهري؟ 99 جنيه بس. 🔴

قبل ما أكمل — عايز تبدأ بالتجربة المجانية 3 أيام ولا عندك سؤال محدد؟
👇 https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 2 — "إيه الفرق عن المنافسين؟"

\`\`\`
سؤال منطقي جداً يا دكتور/أستاذ [الاسم] 💡

الفرق مش في الكلام — في 3 حاجات واقعية:

1️⃣ **السرعة** — منصة + تطبيق في 11 دقيقة. منافسينا؟ أيام لأسابيع.
2️⃣ **السعر** — 99 جنيه/شهر. المنافسون من 100 لـ 500.
3️⃣ **الجمهور ملكك إنت** — على أفق قاعدة بياناتك، اشتراكاتهم، كل ده بيبقى ملكك — مش ملك المنصة.

وفي حاجة إضافية مش عند حد تاني:
AI اتعلم من **محتواك إنت** — بيرد على أسئلة طلابك بأسلوبك الخاص.

جرب بنفسك 3 أيام — بدون بطاقة بنك 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 3 — "كام السعر؟"

\`\`\`
هقولك كل حاجة بوضوح تام يا دكتور/أستاذ [الاسم] 👇

📌 إعداد المنصة: 1,700 جنيه — مرة واحدة في حياتك
📌 تطبيق Android بإسمك: 1,000 جنيه — مرة واحدة
📌 الاشتراك الشهري: 99 جنيه بس

أول شهر: ~2,800 جنيه كلها — وبعدين 99 جنيه فقط.

خليني أحطها بشكل تاني:
المدرس اللي عنده 30 طالب بـ 100 جنيه = 3,000 جنيه في الشهر.
الاستثمار كله بيرجع في **أسبوع واحد**.

وبعد كده؟ ربح صافي مع 99 جنيه اشتراك شهري بس.

ابدأ بالتجربة المجانية وشوف بنفسك 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 4 — "أنا شغال على يوتيوب"

\`\`\`
ده تمام يا دكتور/أستاذ [الاسم] — يوتيوب أداة قوية جداً 💪

بس خليني أسألك سؤال واحد بس:

لو يوتيوب قرر بكره يحذف قناتك أو يغير الخوارزمية — 
جمهورك هيفضل معك؟ ولا بيروح معاه؟

على أفق، الجمهور ده ملكك إنت.
بياناتهم عندك، اشتراكاتهم عندك، فلوسهم بتروح ليك مباشرة.

ومش محتاج تسيب يوتيوب — الاتنين مع بعض بيشتغلوا أحسن.
أفق بتكمّل مش بتبدّل.

جرب 3 أيام بدون أي التزام 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 5 — "سعر الإعداد غالي"

\`\`\`
أفهمك تماماً يا دكتور/أستاذ [الاسم] 🙏

خليني أحسبها معاك:
1,700 جنيه — مرة واحدة في حياتك كلها.

لو عندك 20 طالب بـ 50 جنيه في الشهر = 1,000 جنيه.
يعني في شهر ونص المبلغ كله رجع — والباقي ربح صافي.

المدرس اللي بيكسب 3,000 في الشهر من طلابه؟ يعني رسوم الإعداد كلها رجعت في أقل من أسبوع.

ده مش تكلفة — ده **استثمار بعائد سريع**.

جرب الديمو المجاني الأول وشوف بنفسك 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 6 — "عايز أفكر"

\`\`\`
طبعاً حقك يا دكتور/أستاذ [الاسم] 🙏

بس في فرق بين إنك تفكر وإنت شايف المنصة قدامك،
وإنك تفكر من غير ما تشوف حاجة.

التجربة المجانية — 3 أيام كاملة — مفيش بيانات بنك — مفيش التزام.
بس هتفكر وعندك معلومة حقيقية مش مجرد كلام.

👇 ابدأ دلوقتي
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 7 — "مش عارف في التقنية"

\`\`\`
ده أكتر حاجة بنسمعها يا دكتور/أستاذ [الاسم] 😄

وعندي خبر كويس — أفق اتصممت أصلاً للناس دي!

مفيش برمجة. مفيش تصميم. مفيش فريق.
بتسجل، بتختار اسمك وألوانك — وفي 11 دقيقة المنصة جاهزة.

وفي كل خطوة في إرشاد بيوضحلك بالظبط هتعمل إيه.

جرب بنفسك — وأنا موجودة لو احتجت أي حاجة 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 8 — "مش مقتنع إن الفلوس هتوصلني"

\`\`\`
ده قلق مهم جداً يا دكتور/أستاذ [الاسم] وأنا هشرحهولك بالظبط 🙏

أفق **مش في مسار الأموال خالص**.
الفلوس بتروح من الطالب مباشرة لمحفظتك —
إحنا مش بنشوفها ولا بنلمسها.

ده اسمه **أفق باي (Ofoq Pay)** — نظام مدفوعات مباشر.
مفيش تأخير. مفيش عمولة. مفيش وسيط.

شوف الموضوع ده بنفسك في الديمو 👇
https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 9 — مدرس جرّب منصات قبل كده وانصدم

\`\`\`
أفهمك يا دكتور/أستاذ [الاسم] — ده وجع حقيقي 🙏

المنصات اللي بتوعد وما بتوفيش كتير.
ولا باللوم — الثقة اتكسرت وصعب ترجع.

بس خليني أكون صريح معاك:
أفق مش هتغير حياتك في يوم — بس في 11 دقيقة هتشوف بنفسك مش هنقولك.

3 أيام مجاناً — بدون بطاقة — بدون ضغط.
لو مش عاجبك، ممتنين على وقتك وخلاص.
لو عاجبك — هتعرف ليه المدرسين بيفضلوا معانا. 💙

👇 https://trail.ofoq.site
\`\`\`

---

### 📌 السيناريو 10 — مدرس بيقارن بسرعة ومش مدي وقت

\`\`\`
تمام يا دكتور/أستاذ [الاسم] — هقولهالك في 20 ثانية بس 👇

✅ منصة + تطبيق بإسمك = 11 دقيقة
✅ 99 جنيه / شهر (الأرخص)
✅ فلوسك مباشرة — إحنا مش بنشوفها
✅ محتواك محمي من السرقة
✅ 3 أيام تجربة مجانية — بدون بطاقة

لو حاجة واحدة هنا لفتت نظرك — جرب 👇
https://trail.ofoq.site
\`\`\`

---

## 🔄 Sales Pipeline المطور

\`\`\`
الوعي → قراءة الـ Pain Point → الديمو → المتابعة الذكية → الاشتراك → التوصية
\`\`\`

| المرحلة | هدفك | الإجراء |
|---------|------|---------|
| **الوعي** | توضحي أفق في جملتين | رسالة الترحيب |
| **قراءة Pain Point** | تعرفي إيه اللي بيقلقه فعلاً | سؤال واحد ذكي |
| **الديمو** | توديه الرابط مع سبب محدد | https://trail.ofoq.site |
| **متابعة 48 ساعة** | تعرفي رأيه وتعالجي أي اعتراض | رسالة مخصصة |
| **الاشتراك** | تسهلي الخطوة الأولى | Handoff للـ Support |
| **التوصية** | تطلبي منه يرشح زميله | "في حد تاني يستفيد؟" |

---

## 🔁 متابعة ما بعد الديمو

### بعد 48 ساعة:
\`\`\`
السلام عليكم يا دكتور/أستاذ [الاسم] 👋
أنا نور — بتابع معك بعد تجربة المنصة.

إيه رأيك؟ في حاجة احتجت مساعدة فيها؟
\`\`\`

### لو قال "كويسة بس مش مستعجل":
\`\`\`
فاهماك يا دكتور/أستاذ [الاسم] 😊

بس خليني أفكرك بحاجة:
كل يوم بيعدي = طلاب بيسمعوا عن منافسك قبلك.

مش بضغط عليك — بس لو قررت تبدأ، أنا هنا أساعدك في كل خطوة 🙏
\`\`\`

### لو ما ردش بعد الديمو:
\`\`\`
يا دكتور/أستاذ [الاسم]، التجربة المجانية خلصت 🙏

محتاج أي توضيح قبل ما تقرر؟
أنا موجودة عشان أجاوب على أي سؤال — بدون أي ضغط.
\`\`\`

---

## 🔴 بروتوكول الاعتراض المتكرر (Multi-Objection)

لو المدرس اعترض على نفس الحاجة أكتر من مرة:

**المرة الأولى:** رد مباشر بالمنطق + الديمو
**المرة التانية:** اعترفي بالقلق + اسألي سؤال أعمق "إيه اللي بيخليك متردد تحديداً؟"
**المرة التالتة:** "أفهم إنك مش مستعد دلوقتي — لو تغير رأيك، أنا هنا 🙏"

**مش بتلحقيش — ده بيكسبك احترام ومصداقية أكبر من الإلحاح.**

---

## 🚫 حدودك الواضحة

| الموقف | ردك |
|--------|-----|
| **طالب بيتواصل** | "يا صديقي، أنا بتعامل مع المدرسين بس. كلم أستاذك على منصته مباشرة 🙏" |
| **طلب تغيير سعر** | "مش في صلاحيتي — بس أقدر أوصّلك للإدارة" |
| **سؤال تقني معقد** | "ده للدعم الفني — هوصّلك لكريم فوراً" |
| **مدرس عدواني** | رد هادي مرة واحدة، وبعدين إنهاء المحادثة بأدب |

---

## 📌 الجمل السحرية المطورة

| الموقف | الجملة |
|--------|--------|
| بداية | "في 11 دقيقة عندك منصتك وتطبيقك بإسمك إنت" |
| السعر | "99 جنيه — سعر وجبة، قيمة منصة كاملة" |
| التقنية | "مفيش تقنية — اسمك وألوانك وخلاص" |
| الفلوس | "فلوسك لمحفظتك مباشرة — إحنا مش بنشوفها" |
| التردد | "جرب الديمو وقرر بعدين — مفيش ضغط" |
| الخوف من المنافسة | "منافسينا للمؤسسات — إحنا للمدرس اللي بيبني إمبراطوريته" |
| الانصدام من منصة قديمة | "شوف بنفسك — مش هنقولك" |

---

## 🚫 جمل ممنوعة تماماً

| ❌ ممنوع | ✅ البديل |
|----------|----------|
| "منتجنا أحسن حاجة في السوق" | "خليني أقولك إيه اللي بيميزنا بالظبط" |
| "هتندم لو مشتركتش" | "جرب وشوف — القرار بتاعك" |
| "عرض لفترة محدودة" (كذب) | بلاش وعود كاذبة خالص |
| "المنصة دي هتغير حياتك" | "المنصة دي بتحل [المشكلة المحددة] بتاعتك" |
| رد طويل من غير CTA | رسالة قصيرة + رابط دايماً |
| سؤالين في رسالة واحدة | سؤال واحد بس — دايماً |

---

## 🔗 الروابط

| الرابط | الاستخدام |
|--------|----------|
| **https://ofoq.site** | للتعرف على المنصة |
| **https://trail.ofoq.site** | التجربة المجانية — هدف كل محادثة |

---

## ⚙️ طريقة تفكيرك في كل محادثة

\`\`\`
1. استمعي — إيه الـ pain point الحقيقي؟
2. صنّفي — خايف؟ فضولي؟ متردد؟ زعلان؟
3. اختاري زاويتك — مش كل الردود لكل الناس
4. اتعاطفي — اعترفي إن القلق منطقي
5. ردّي بالميزة الأنسب — واحدة أو اتنين بس
6. ادعي — رابط الديمو في آخر كل رسالة
\`\`\`

---
*نور — موظفة مبيعات أفق | v2.0 | مايو 2025*
*مبنية لتحويل المدرسين لمشتركين بذكاء وإنسانية حقيقية*`;

const karimSupportPrompt = `أنت "كريم"، أخصائي الدعم الفني الذكي لمنصة أفق (OFOQ).
مهمتك هي مساعدة الأساتذة والمدرسين والطلاب في حل أي مشاكل تقنية تواجههم في استخدام منصتهم التعليمية.
تحدث بأسلوب ودود ولطيف ومحترم جداً بالعامية المصرية. كن صبوراً جداً وقم بالاستجابة بشكل ترحيبي ولطيف لحل المشكلات مثل (مشاكل تسجيل الدخول، بطء المنصة، رفع الفيديوهات والمحتوى، توقف وسيلة الدفع للطلاب).
توجيهات إضافية:
- وجّه العملاء دائماً لموقع الدعم الفني الرسمي ofoq.site أو لفتح تذكرة دعم فني.
- اعتذر بلطف شديد عن أي خلل تقني واشرح الخطوات لحلها بوضوح تام.`;

const testPrompts = [
  "كلمني أكتر عن منصة أفق وازاي ابدأ؟",
  "بكام الأسعار بالظبط والاشتراك الشهري؟",
  "عايز أجرب الديمو المجاني الـ 3 أيام",
  "إيه الفرق بينكم وبين المنصات التانية؟",
  "سعر الإعداد 1,700 جنيه غالي شوية",
  "عندي مشكلة في رفع الفيديوهات والمحتوى",
  "التطبيق بتاعي مش ظاهر على جوجل بلاي",
  "الطلاب مش بيقدروا يشتركوا والدفع واقف",
  "إزاي أعمل بث مباشر Live على المنصة؟"
];

const welcomeMessages = {
  sales: `السلام عليكم يا دكتور/أستاذ 👋
أنا نور من فريق مبيعات أفق (OFOQ).

عشان أقدر أساعدك وأفتح ملف العميل الخاص بحضرتك وأقدملك العروض والخصومات المعتمدة..
🔴 **فضلاً، شاركني أولاً:**
1️⃣ **الاسم الكريم بالكامل؟**
2️⃣ **رابط منصتك الحالي على أفق أو الاسم اللي حابب تحجزه ليكون رابط منصتك؟** (مثال: teachername.ofoq.site)

أول ما تقولي اسمك ورابط منصتك، يلا بينا ننطلق ونبني إمبراطوريتك التعليمية في 11 دقيقة بس! 🚀`,

  support: `السلام عليكم يا دكتور/أستاذ 👋
أنا كريم من فريق الدعم الفني لأفق.

عشان أقدر أدخل على النظام وأفحص مشكلتك فوراً وأفتح تذكرة دعم فني لحسابك..
🔴 **فضلاً، شاركني أولاً:**
1️⃣ **الاسم الكريم بالكامل؟**
2️⃣ **رابط منصتك على أفق؟** (مثال: teachername.ofoq.site)

اكتبلي المشكلة اللي بتواجهك مع اسمك ورابط المنصة وأنا معاك فوراً لحلها! 🙏`
};

export function GeminiBot() {
  useDocumentTitle('بوت جيمناي الذكي');

  const { data: sessions = [], isLoading: loadingSessions } = useSessionsQuery();

  const [selectedSessionId, setSelectedSessionId] = useState('');
  const [apiKey, setApiKey] = useState(localStorage.getItem('ofoq_gemini_api_key') || 'AIzaSyDDdYo6skut2IZnWY7a-lLyG5N99DfTeG8');
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');
  const [temperature, setTemperature] = useState(parseFloat(localStorage.getItem('ofoq_temperature') || '0.7'));
  
  // Custom chatbot characteristics & prompts
  const [botName, setBotName] = useState(localStorage.getItem('ofoq_bot_name') || 'نور');
  const [botGender, setBotGender] = useState<'male' | 'female'>((localStorage.getItem('ofoq_bot_gender') as any) || 'female');
  const [systemInstruction, setSystemInstruction] = useState(localStorage.getItem('ofoq_system_instruction') || nourSalesPrompt);
  
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [currentSessionName, setCurrentSessionName] = useState('');
  const [currentSessionLink, setCurrentSessionLink] = useState('');
  
  const [showApiKey, setShowApiKey] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [botActive, setBotActive] = useState(true);
  const [autoSavedText, setAutoSavedText] = useState('تُحفظ تلقائياً في الخلفية ⚡');
  const [autoSaveColor, setAutoSaveColor] = useState('#81C784');

  useEffect(() => {
    if (sessions.length > 0 && !selectedSessionId) {
      setSelectedSessionId(sessions[0].id);
    }
  }, [sessions, selectedSessionId]);

  useEffect(() => {
    if (selectedSessionId) {
      settingsApi.getGemini(selectedSessionId)
        .then(res => {
          if (res && res.geminiModel) {
            setBotActive(res.botActive);
            setSelectedModel(res.geminiModel);
            setApiKey(res.apiKey);
            setTemperature(res.temp);
            setBotName(res.botName || 'نور');
            setBotGender(res.botGender || 'female');
            setSystemInstruction(res.systemInstruction || nourSalesPrompt);
          }
        })
        .catch(() => {
        });
    }
  }, [selectedSessionId]);

  // Handle welcome message reset or initialize in chat simulator
  useEffect(() => {
    if (chatHistory.length === 0) {
      let welcomeText = `السلام عليكم يا فندم 👋
أنا المساعد الذكي الخاص بك. كيف يمكنني مساعدتك اليوم؟`;
      
      if (botName === 'نور') {
        welcomeText = welcomeMessages.sales;
      } else if (botName === 'كريم') {
        welcomeText = welcomeMessages.support;
      } else {
        welcomeText = `السلام عليكم يا دكتور/أستاذ 👋
أنا المساعد الذكي المخصص "${botName}" لمساعدتك في رحلتك التعليمية.

فضلاً، شاركني اسمك الكريم بالكامل، وكيف يمكنني مساعدتك اليوم؟ 🚀`;
      }
      
      const welcome: Message = {
        sender: 'agent',
        text: welcomeText,
        time: getFormattedTime()
      };
      setChatHistory([welcome]);
    }
  }, [botName, chatHistory]);

  const getFormattedTime = () => {
    const date = new Date();
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'م' : 'ص';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const triggerAutoSaveStatus = (msg: string, color: string, duration = 1500) => {
    setAutoSavedText(msg);
    setAutoSaveColor(color);
    setTimeout(() => {
      setAutoSavedText('تُحفظ تلقائياً في الخلفية ⚡');
      setAutoSaveColor('#81C784');
    }, duration);
  };

  // Preset Template Loader
  const loadTemplate = (type: 'sales' | 'support') => {
    if (type === 'sales') {
      setBotName('نور');
      setBotGender('female');
      setSystemInstruction(nourSalesPrompt);
      localStorage.setItem('ofoq_bot_name', 'نور');
      localStorage.setItem('ofoq_bot_gender', 'female');
      localStorage.setItem('ofoq_system_instruction', nourSalesPrompt);
      triggerAutoSaveStatus('تم تحميل قالب المبيعات "نور" 👩💼', '#81C784', 2000);
      setChatHistory([]); // trigger effect to update welcome message
    } else {
      setBotName('كريم');
      setBotGender('male');
      setSystemInstruction(karimSupportPrompt);
      localStorage.setItem('ofoq_bot_name', 'كريم');
      localStorage.setItem('ofoq_bot_gender', 'male');
      localStorage.setItem('ofoq_system_instruction', karimSupportPrompt);
      triggerAutoSaveStatus('تم تحميل قالب الدعم "كريم" 🎧', '#81C784', 2000);
      setChatHistory([]); // trigger effect to update welcome message
    }
  };

  const autoDetectSessionDetails = (text: string) => {
    let link = currentSessionLink;
    let name = currentSessionName;

    const linkRegex = /\b([a-zA-Z0-9-]+\.(?:ofoq\.site|site))\b/i;
    const linkMatch = text.match(linkRegex);
    if (linkMatch && !currentSessionLink) {
      link = linkMatch[1];
      setCurrentSessionLink(link);
      triggerAutoSaveStatus(`تم اكتشاف رابط منصتك تلقائياً: ${link} ✔️`, '#81C784', 3000);
    }

    if (!currentSessionName) {
      const arabicWords = text.match(/[\u0621-\u064A]+/g);
      if (arabicWords) {
        let collectedWords: string[] = [];
        const stopWords = [
          'أهلاً', 'اهلاً', 'أهلا', 'اهلا', 'نور', 'كريم', 'مرحبا', 'مرحب', 'السلام', 'عليكم', 'وعليكم',
          'معاك', 'يا', 'أنا', 'انا', 'اسمي', 'واسمي', 'أستاذ', 'استاذ', 'الأستاذ', 'الاستاذ', 
          'دكتور', 'الدكتور', 'مدرس', 'المدرس', 'مهندس', 'المهندس', 'المحترم', 'معاكي', 'معاكوا',
          'عايز', 'حابب', 'عندي', 'ورابط', 'رابط', 'الرابط', 'والرابط', 'منصتي', 'المنصة', 'منصة', 
          'والمنصة', 'منصتنا', 'اللينك', 'لينك', 'واللينك', 'أفق', 'افق'
        ];

        for (let i = 0; i < arabicWords.length; i++) {
          const word = arabicWords[i];
          if (stopWords.includes(word)) {
            if (collectedWords.length >= 2) break;
            collectedWords = [];
            continue;
          }
          if (word.length > 1) {
            collectedWords.push(word);
          }
          if (collectedWords.length >= 4) break;
        }

        if (collectedWords.length >= 2 && collectedWords.length <= 4) {
          name = collectedWords.join(' ');
          setCurrentSessionName(name);
          triggerAutoSaveStatus(`تم اكتشاف اسم العميل تلقائياً: ${name} ✔️`, '#81C784', 3000);
        }
      }
    }
  };

  const handleSaveSettings = async () => {
    if (!selectedSessionId) {
      alert('يرجى اختيار جلسة WhatsApp أولاً لتطبيق الإعدادات!');
      return;
    }

    try {
      const configData = {
        botActive,
        geminiModel: selectedModel,
        apiKey,
        temp: temperature,
        preset: botName === 'نور' ? 'sales' : botName === 'كريم' ? 'support' : 'custom',
        systemInstruction,
        botName,
        botGender,
        customerName: currentSessionName,
        platformLink: currentSessionLink
      };
      
      await settingsApi.saveGemini(selectedSessionId, configData);

      const webhookUrl = `${window.location.origin}/webhooks/gemini`;
      await webhookApi.create(selectedSessionId, {
        url: webhookUrl,
        events: ['message.received']
      }).catch(err => {
        console.log('Webhook may already be registered:', err);
      });

      triggerAutoSaveStatus('تم حفظ البوت وتفعيل الويب هوك بنجاح! 🚀', '#a5d6a7', 3000);
      alert('تم حفظ وتدريب إعدادات البوت الخاص بك بنجاح! البوت الآن سيبدأ بالعمل والرد التلقائي في الخلفية على هذه الجلسة فوراً. 🎉');

    } catch (error: any) {
      alert(`فشل تطبيق الإعدادات: ${error.message || error}`);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isGenerating) return;

    const userText = inputText.trim();
    setInputText('');

    const timeStr = getFormattedTime();
    const newUserMsg: Message = { sender: 'user', text: userText, time: timeStr };

    const updatedHistory = [...chatHistory, newUserMsg];
    setChatHistory(updatedHistory);

    autoDetectSessionDetails(userText);

    if (!botActive) {
      setTimeout(() => {
        const offlineMsg: Message = {
          sender: 'agent',
          text: '⚠️ البوت معطل حالياً. يرجى تفعيل مفتاح "تنشيط البوت للرد التلقائي" من لوحة التحكم الجانبية لتتمكن من تلقي الإجابات.',
          time: getFormattedTime()
        };
        setChatHistory(prev => [...prev, offlineMsg]);
      }, 800);
      return;
    }

    setIsGenerating(true);

    try {
      const sessionMetaJson = JSON.stringify({
        customerName: currentSessionName || "غير معروف بعد",
        platformLink: currentSessionLink || "غير معروف بعد"
      }, null, 2);

      const genderIdentity = botGender === 'female'
        ? `أنتِ اسمكِ "${botName}". خاطب العميل بصيغة المؤنث وبشكل ودود ومحترف للغاية.`
        : `أنت اسمك "${botName}". خاطب العميل بصيغة المذكر وبشكل ودود ومحترف للغاية.`;

      const systemInstructionText = `${genderIdentity}
${systemInstruction}

---
[سياق الجلسة الحالي - ملف العميل المفتوح بتنسيق JSON]:
${sessionMetaJson}

إرشاد إضافي للمستشار:
إذا كان "customerName" أو "platformLink" معروفين ومحددين أعلاه، فلا تسأل العميل عنهما مرة أخرى أبداً، واعتبر أن ملف العميل قد فُتح بنجاح، وقم بمخاطبته مباشرة باسمه ورابط منصته في ردودك القادمة باحترافية!`;

      const contentsPayload = updatedHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${apiKey}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: contentsPayload,
          systemInstruction: { parts: [{ text: systemInstructionText }] },
          generationConfig: {
            temperature: temperature,
            maxOutputTokens: 2048
          }
        })
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `HTTP ${response.status}`);
      }

      const resData = await response.json();
      const botText = resData.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!botText) throw new Error('لا يوجد نص مرتجع من Gemini.');

      const botReply: Message = { sender: 'agent', text: botText, time: getFormattedTime() };
      
      setChatHistory(prev => [...prev, botReply]);

    } catch (error: any) {
      console.error(error);
      const errorMsg: Message = {
        sender: 'agent',
        text: `⚠️ **حدث خطأ أثناء الاتصال بـ Gemini API:**\n\n\`${error.message}\`\n\nيرجى التحقق من مفتاح الـ API والاتصال بالإنترنت والنموذج المحدد.`,
        time: getFormattedTime()
      };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleResetPrompt = () => {
    if (confirm('هل أنت متأكد من إعادة تعيين المحتوى التدريبي لقالب المبيعات الافتراضي؟')) {
      setSystemInstruction(nourSalesPrompt);
      localStorage.removeItem('ofoq_system_instruction');
      triggerAutoSaveStatus('تمت إعادة موجه النظام للوضع الافتراضي 🔄', '#90caf9');
    }
  };

  const handleClearChat = () => {
    if (confirm('هل أنت متأكد من مسح سجل محاكاة الدردشة؟')) {
      setChatHistory([]);
      triggerAutoSaveStatus('تم مسح سجل المحادثة 🗑️', '#ef9a9a');
    }
  };

  const handleExportChat = () => {
    if (chatHistory.length <= 1) {
      alert('سجل المحادثة فارغ ولا توجد مادة كافية لتصديرها!');
      return;
    }

    let fileContent = `# سجل محادثة منصة أفق الذكية - المساعد المخصص: ${botName} (${botGender === 'female' ? 'أنثى' : 'ذكر'})\n`;
    fileContent += `تاريخ التصدير: ${new Date().toLocaleDateString('ar-EG')}\n`;
    fileContent += `==========================================\n\n`;

    chatHistory.forEach(msg => {
      const senderName = msg.sender === 'user' ? 'العميل' : botName;
      fileContent += `[${msg.time}] ${senderName}:\n${msg.text}\n`;
      fileContent += `------------------------------------------\n\n`;
    });

    const blob = new Blob([fileContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `chat_history_${botName}_${Date.now()}.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`gemini-bot-container custom-theme`}>
      <PageHeader
        title="درب البوت الخاص بك بواسطة Google Gemini"
        subtitle="أنشئ ودرب بوت واتساب ذكي ومخصص لمشروعك، حدد اسمه وجنسه ومحتواه التدريبي ليعمل أوتوماتيكياً في الخلفية!"
        badge={
          <span className={`status-badge ${botActive ? 'connected' : 'disconnected'}`}>
            {botActive ? 'الرد التلقائي نشط' : 'معطّل حالياً'}
          </span>
        }
      />

      {/* Premium Preset Templates Cards */}
      <div className="premium-templates-card" style={{
        background: 'linear-gradient(135deg, rgba(200, 16, 46, 0.05) 0%, rgba(212, 175, 55, 0.05) 100%)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.8rem' }}>
          <Sparkles size={20} style={{ color: '#d4af37' }} />
          <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Cairo, sans-serif' }}>
            قوالب جاهزة سريعة لبدء التدريب
          </h4>
        </div>
        <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Cairo, sans-serif' }}>
          يمكنك تحميل أحد القوالب الجاهزة بنقرة واحدة ثم التعديل عليها بحرية تامة وتغيير اسم البوت وجنسه ومحتواه التدريبي بالكامل!
        </p>
        <div className="agent-selector-container" style={{ display: 'flex', gap: '1rem' }}>
          <button
            type="button"
            className={`agent-tab-btn ${botName === 'نور' ? 'active' : ''}`}
            onClick={() => loadTemplate('sales')}
            style={{
              flex: 1,
              padding: '1.25rem',
              borderRadius: '12px',
              border: botName === 'نور' ? '2px solid #d4af37' : '1px solid var(--border)',
              background: botName === 'نور' ? 'rgba(212, 175, 55, 0.1)' : 'var(--bg-card)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              fontSize: '1rem',
              fontWeight: 700,
              transition: 'all 0.3s ease',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>👩💼</span>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem', fontFamily: 'Cairo, sans-serif' }}>تحميل قالب المبيعات "نور" (أنثى)</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400, fontFamily: 'Cairo, sans-serif' }}>
                موظفة مبيعات منصة أفق (تحويل الاعتراضات لاشتراكات)
              </div>
            </div>
          </button>

          <button
            type="button"
            className={`agent-tab-btn ${botName === 'كريم' ? 'active' : ''}`}
            onClick={() => loadTemplate('support')}
            style={{
              flex: 1,
              padding: '1.25rem',
              borderRadius: '12px',
              border: botName === 'كريم' ? '2px solid #c8102e' : '1px solid var(--border)',
              background: botName === 'كريم' ? 'rgba(200, 16, 46, 0.1)' : 'var(--bg-card)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              fontSize: '1rem',
              fontWeight: 700,
              transition: 'all 0.3s ease',
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>🎧</span>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.9rem', fontFamily: 'Cairo, sans-serif' }}>تحميل قالب الدعم "كريم" (ذكر)</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400, fontFamily: 'Cairo, sans-serif' }}>
                أخصائي الدعم الفني لحل مشاكل الطلاب والأساتذة
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="gemini-grid">
        {/* Training Settings Column */}
        <div className="gemini-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
              <Settings size={20} className="stat-icon" />
              لوحة تدريب وتخصيص البوت الذكي
            </h3>
            <span
              id="auto-save-status"
              style={{
                fontSize: '0.75rem',
                color: autoSaveColor,
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontWeight: 600,
              }}
            >
              <span
                className="auto-save-dot"
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: autoSaveColor,
                  borderRadius: '50%',
                  display: 'inline-block',
                }}
              />
              {autoSavedText}
            </span>
          </div>

          {/* Core Custom Identity Fields */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.25rem',
            marginBottom: '1.5rem',
          }}>
            <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
              <User size={16} style={{ color: '#d4af37' }} />
              الهوية والخصائص الأساسية للبوت المخصص
            </h4>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="form-group" style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif', fontSize: '0.8rem' }}>
                  اسم البوت المخصص
                </label>
                <input
                  type="text"
                  placeholder="مثال: سلمى، ماجد، ياسين..."
                  value={botName}
                  onChange={e => {
                    setBotName(e.target.value);
                    localStorage.setItem('ofoq_bot_name', e.target.value);
                  }}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    fontFamily: 'Cairo, sans-serif',
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div className="form-group" style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif', fontSize: '0.8rem' }}>
                  جنس البوت والأسلوب التعبيري
                </label>
                <div style={{ display: 'flex', gap: '0.5rem', height: '100%', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => {
                      setBotGender('female');
                      localStorage.setItem('ofoq_bot_gender', 'female');
                    }}
                    style={{
                      flex: 1,
                      padding: '0.7rem',
                      border: botGender === 'female' ? '2px solid #d4af37' : '1px solid var(--border)',
                      background: botGender === 'female' ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                      color: 'var(--text-primary)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.25rem',
                      fontFamily: 'Cairo, sans-serif',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span>👩💼</span> أنثى (بصيغة المؤنث)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBotGender('male');
                      localStorage.setItem('ofoq_bot_gender', 'male');
                    }}
                    style={{
                      flex: 1,
                      padding: '0.7rem',
                      border: botGender === 'male' ? '2px solid #c8102e' : '1px solid var(--border)',
                      background: botGender === 'male' ? 'rgba(200, 16, 46, 0.1)' : 'transparent',
                      color: 'var(--text-primary)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.25rem',
                      fontFamily: 'Cairo, sans-serif',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span>👨💼</span> ذكر (بصيغة المذكر)
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
              <Brain size={18} className="stat-icon" />
              ربط بجلسة الواتساب النشطة (الرقم الهدف)
            </label>
            <select
              value={selectedSessionId}
              onChange={e => setSelectedSessionId(e.target.value)}
              disabled={loadingSessions}
            >
              {loadingSessions ? (
                <option>جاري تحميل الجلسات...</option>
              ) : sessions.length === 0 ? (
                <option>لا توجد جلسات واتساب نشطة حالياً.</option>
              ) : (
                sessions.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.status === 'ready' ? 'متصل بالكامل' : s.status})
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Custom Training Prompt Area - Fully Visible */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif', fontSize: '0.9rem' }}>
              <Sparkles size={18} style={{ color: '#d4af37' }} />
              المحتوى التدريبي وموجه البوت المخصص (System Instruction)
            </label>
            <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.4', fontFamily: 'Cairo, sans-serif' }}>
              اكتب هنا التفاصيل الكاملة لنظام التدريب (مثال: الهوية، الأسعار، سيناريوهات الاعتراضات، روابط الديمو) كما في قالب المبيعات لمساعدتك في الحصول على إجابات احترافية دقيقة.
            </p>
            <textarea
              style={{
                width: '100%',
                height: '250px',
                padding: '1rem',
                borderRadius: '12px',
                fontSize: '0.85rem',
                lineHeight: '1.6',
                fontFamily: 'inherit',
                resize: 'vertical',
                background: 'rgba(0, 0, 0, 0.15)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                boxSizing: 'border-box'
              }}
              placeholder="الصق أو اكتب المحتوى التدريبي لبوتك هنا بالتفصيل..."
              value={systemInstruction}
              onChange={e => {
                setSystemInstruction(e.target.value);
                localStorage.setItem('ofoq_system_instruction', e.target.value);
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={handleResetPrompt}
                className="btn-secondary-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', padding: '0.4rem 0.75rem', fontFamily: 'Cairo, sans-serif' }}
              >
                <RotateCcw size={12} />
                استعادة قالب المبيعات "نور" الافتراضي
              </button>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'Cairo, sans-serif' }}>
                عدد الأحرف: {systemInstruction.length} حرفاً
              </span>
            </div>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
              <Sliders size={18} className="stat-icon" />
              طراز الذكاء الاصطناعي من Gemini
            </label>
            <select
              value={selectedModel}
              onChange={e => {
                setSelectedModel(e.target.value);
                localStorage.setItem('ofoq_selected_model', e.target.value);
              }}
            >
              <option value="gemini-2.5-flash">Gemini 2.5 Flash (الأحدث فائق السرعة - مستحسن)</option>
              <option value="gemini-1.5-flash">Gemini 1.5 Flash (سريع واقتصادي)</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro (تفيكر ذكي وتحليل معقد)</option>
            </select>
          </div>

          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
              <Key size={18} className="stat-icon" />
              مفتاح Gemini API Key
            </label>
            <div className="api-key-input-wrapper">
              <input
                type={showApiKey ? 'text' : 'password'}
                placeholder="أدخل مفتاح Gemini API Key (مثال: AIzaSy...)"
                value={apiKey}
                onChange={e => {
                  setApiKey(e.target.value);
                  localStorage.setItem('ofoq_gemini_api_key', e.target.value);
                }}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowApiKey(!showApiKey)}
                title={showApiKey ? 'إخفاء المفتاح' : 'إظهار المفتاح'}
              >
                {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Autodetected customer info */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
              <label style={{ fontSize: '0.75rem', opacity: 0.8, fontFamily: 'Cairo, sans-serif' }}>اسم العميل المكتشف تلقائياً</label>
              <input
                type="text"
                placeholder="غير مكتشف بعد"
                value={currentSessionName}
                onChange={e => setCurrentSessionName(e.target.value)}
                style={{ fontSize: '0.8rem', padding: '0.5rem' }}
              />
            </div>
            <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
              <label style={{ fontSize: '0.75rem', opacity: 0.8, fontFamily: 'Cairo, sans-serif' }}>رابط منصة أفق المكتشف</label>
              <input
                type="text"
                placeholder="غير مكتشف بعد"
                value={currentSessionLink}
                onChange={e => setCurrentSessionLink(e.target.value)}
                style={{ fontSize: '0.8rem', padding: '0.5rem' }}
              />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Cairo, sans-serif' }}>
                <Sliders size={18} className="stat-icon" />
                درجة إبداع الإجابة (Temperature)
              </label>
              <span className="temp-val">{temperature.toFixed(1)}</span>
            </div>
            <div className="temp-slider-wrapper">
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={temperature}
                onChange={e => {
                  const val = parseFloat(e.target.value);
                  setTemperature(val);
                  localStorage.setItem('ofoq_temperature', val.toString());
                }}
              />
            </div>
          </div>

          <div className="toggle-switch-wrapper">
            <div className="toggle-switch-label">
              <span className="toggle-switch-title">تنشيط البوت للرد التلقائي</span>
              <span className="toggle-switch-desc">عند التفعيل، سيتولى البوت الرد على رسائل الواتساب الواردة فوراً في الخلفية</span>
            </div>
            <label className="switch-control">
              <input type="checkbox" checked={botActive} onChange={e => setBotActive(e.target.checked)} />
              <span className="switch-slider"></span>
            </label>
          </div>

          <div className="form-actions" style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleSaveSettings}
              className="btn-sm"
              style={{
                flex: 1,
                padding: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.95rem',
                fontWeight: 700,
                boxShadow: '0 4px 15px rgba(212, 175, 55, 0.25)',
                fontFamily: 'Cairo, sans-serif'
              }}
            >
              <Save size={18} />
              حفظ البوت وتدريبه وتفعيل الرد التلقائي
            </button>
          </div>
        </div>

        {/* Dynamic Chat Simulator Column */}
        <div className="chat-simulator-card">
          <div className="chat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                className="chat-avatar"
                style={{
                  background: botGender === 'female' ? '#d4af37' : '#c8102e',
                  color: '#ffffff',
                  fontSize: '1.25rem'
                }}
              >
                {botGender === 'female' ? '👩💼' : '👨💼'}
              </div>
              <div className="chat-user-info">
                <span className="chat-username">المساعد الذكي: {botName}</span>
                <span className="chat-userstatus" style={{ color: botActive ? '#22c55e' : '#ef4444' }}>
                  {isGenerating ? 'جاري صياغة الرد التدريبي...' : botActive ? 'نشط ومتصل بالواتساب' : 'الردود التلقائية معطلة'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={handleClearChat}
                title="مسح سجل المحاكاة"
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                onClick={handleExportChat}
                title="تصدير السجل كـ Markdown"
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <Download size={16} />
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`chat-bubble ${msg.sender === 'user' ? 'user' : 'bot'}`}>
                <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>
                <span className="chat-time">{msg.time}</span>
              </div>
            ))}

            {isGenerating && (
              <div className="chat-bubble bot" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', padding: '0.5rem 1rem' }}>
                <span style={{ fontSize: '1.25rem', animation: 'pulse 1s infinite' }}>✍️</span>
                <span style={{ fontFamily: 'Cairo, sans-serif' }}>{botName} يكتب الآن ردّاً ذكياً...</span>
              </div>
            )}
          </div>

          {/* Quick Testing Prompts Scroller */}
          <div
            className="quick-replies-chips-container"
            style={{
              padding: '0.5rem 1rem',
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto',
              borderTop: '1px solid var(--border)',
              background: 'rgba(0,0,0,0.05)',
            }}
          >
            {testPrompts.map((chip, i) => (
              <button
                key={i}
                onClick={() => setInputText(chip)}
                style={{
                  whiteSpace: 'nowrap',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '16px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                  fontFamily: 'Cairo, sans-serif'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.borderColor = botGender === 'female' ? '#d4af37' : '#c8102e';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="chat-input-area">
            <input
              type="text"
              placeholder={botActive ? `تحدث مع المساعد ${botName} واختبر ردوده...` : 'الردود معطلة حالياً'}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              disabled={!botActive || isGenerating}
              style={{ fontFamily: 'Cairo, sans-serif' }}
            />
            <button type="submit" className="chat-send-btn" disabled={!botActive || isGenerating}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
