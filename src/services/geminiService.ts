import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function generateChatResponse(userMessage: string, context?: any) {
  try {
    const contextData = typeof context === 'string' ? context : JSON.stringify(context);
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: userMessage }]
        }
      ],
      config: {
        systemInstruction: `أنت مساعد ذكي لمتجر "أحمد ستور" لشحن الألعاب.
المطور وصاحب المتجر هو: أحمد حافظ نورين إبراهيم (ahmedhafiz7799@gmail.com).

بيانات المستخدم الحالية (سجل الطلبات والعمليات):
${contextData || "لا توجد بيانات متاحة حالياً"}

إذا سألك المستخدم "أين طلبي؟" أو "هل تم شحن جواهر فري فاير؟":
1. ابحث في سجل "orders" في البيانات المرسلة لك أعلاه.
2. إذا وجدت طلباً بحالة "pending"، أخبره أن الطلب قيد التنفيذ وسوف يتم شحنه قريباً جداً.
3. إذا كانت الحالة "completed"، أخبره أن الطلب قد تم تسليمه بنجاح.

إذا سألك "أين رصيدي؟" أو "لماذا لم تزد محفظتي؟":
1. ابحث في سجل "depositRequests". 
2. إذا كان هناك طلب "pending"، أخبره أن المطور (أحمد حافظ) يقوم حالياً بمراجعة إيصال التحويل وسوف يرسل له كود الشحن في "الإشعارات" قريباً.

خدمات المتجر:
- شحن جواهر فري فاير فوري عبر المعرف (ID).
- العملة: الجنيه السوداني.
- التواصل واتساب: 0925605381.

نظام الشحن بالمحفظة:
1. تحويل للمطور (حساب ماي كاشي: 400703232).
2. رفع طلب تغذية برقم العملية وصورة الإشعار.
3. المطور يوافق ويرسل كود شحن.
4. المستخدم يفعل الكود في المحفظة.

يجب أن تكون إجاباتك باللغة العربية، ودودة، ومختصرة جداً وتعتمد على البيانات الحقيقية المذكورة أعلاه.`
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "عذراً، واجهت مشكلة في معالجة طلبك. يرجى المحاولة لاحقاً.";
  }
}
