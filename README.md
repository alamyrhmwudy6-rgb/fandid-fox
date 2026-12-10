# Fandid Fox - Real Price Server (Binance 5000 Candles)

## شنو يسوي؟
هذا السيرفر يجيب 5000 شمعة حقيقية من Binance، مو وهمية.
Binance يعطي 1000 شمعة فقط بالطلب، فالسيرفر يسوي 5 طلبات ورا بعض ويرجع 5000.

## كيف تنشره؟ 3 دقايق
1. روح vercel.com وسجل دخول بـ GitHub
2. ارفع هذا المجلد كمشروع جديد (Import)
3. رح يعطيك رابط مثل: https://fandid-fox-server.vercel.app
4. جرب: https://fandid-fox-server.vercel.app/api/klines?symbol=BTCUSDT&interval=1m&limit=5000
   لازم يرجع لك count: 5000 و lastPrice حقيقي

## كيف تربطه بالمنصة؟
في ملف frontend-snippet.js بدل YOUR-VERCEL-APP برابطك.

## ملاحظة مهمة عن الذهب
Binance ما عنده XAUUSD مباشرة، عنده PAXGUSDT (ذهب مرمز) سعره يطابق الذهب تقريبا.
لهيك اذا تريد ذهب 100% نفس TradingView، لازم:
- اما تستخدم TradingView Widget المجاني (يعرض نفس تشارت TradingView بالضبط)
- او تشتري مزود مدفوع مثل TwelveData (25$ بالشهر) للذهب والفوركس

## المناطق Support / Resistance
السيرفر يحسبها اوتوماتيكيا من الـ 5000 شمعة:
- المنطقة اللي انلمس السعر بيها 3 مرات على الاقل
- اعلى قمة وادنى قاع

## الملفات
- api/klines.js = 5000 شمعة
- api/ticker.js = اسعار لايف
- frontend-snippet.js = كيف تربطه بالتشارت
