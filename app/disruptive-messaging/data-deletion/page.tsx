import type { Metadata } from "next"
import styles from "../legal.module.css"

export const metadata: Metadata = {
  title: "Data deletion instructions | Disruptive Messaging",
  description: "How to request deletion of your personal information from Disruptive Messaging.",
  alternates: { canonical: "https://www.disruptv.tech/disruptive-messaging/data-deletion" },
}

export default function LegalPage() {
 return (
  <div className={styles.document}>
   <aside className={styles.contents} aria-label="On this page">
    <p>On this page</p>
    <a href="#section-1">Send a request</a>
<a href="#section-2">What happens next</a>
    <a href="#ar" lang="ar" dir="rtl">النسخة العربية ↓</a>
   </aside>
   <div className={styles.articles}>
<article id="en" lang="en" dir="ltr" aria-labelledby="title">
        <header>
          <h1 id="title">Data deletion instructions</h1>
          <p className="subtitle">Disruptive Technologies · Kuwait</p>
        </header>
        <section>
          <h2 id="section-1">Send a request</h2>
          <ol>
            <li>Email <a href="mailto:aziz@disruptv.tech?subject=Disruptive%20Messaging%20data%20deletion">aziz@disruptv.tech</a> with the subject <strong>Disruptive Messaging data deletion</strong>.</li>
            <li>Tell us the WhatsApp number you used, including the country code, and the approximate date of the conversation if you remember it. If your request concerns an operator account, provide the workspace name and work email you used.</li>
            <li>Tell us whether your request covers all information we hold about your use of Disruptive Messaging or specific records. Please omit passwords, verification codes, API keys, financial details and identity documents from your initial email.</li>
          </ol>
        </section>
        <section>
          <h2 id="section-2">What happens next</h2>
          <p>Our team reviews requests directly. We may ask you to confirm that you control the relevant number or account, using only the information needed for verification. Once verified, we locate the relevant message records, Flow submissions and other linked information we hold and delete or de-identify eligible information where appropriate. We reply with the outcome and explain any information we must retain, including the reason.</p>
          <p>Requests are handled individually. The time needed depends on verification, the scope of the records and any legal requirements. The current pilot does not offer a guaranteed fixed response or completion period; any deadline required by applicable law still applies. For an update on your request, email <a href="mailto:aziz@disruptv.tech">aziz@disruptv.tech</a>.</p>
          <p>Deleting eligible records from the active database does not immediately erase information from separately held encrypted recovery copies. Where those copies exist, they remain access-restricted and may contain residual information until they are retired. The current pilot has no fixed automatic backup-deletion schedule, so we do not guarantee that backup copies are erased within a specified number of days. The request covers records held by Disruptive Technologies. For copies held by WhatsApp or on your device, use WhatsApp’s own controls or assistance.</p>
        </section>
        <p><a href="/disruptive-messaging/privacy">Read the Disruptive Messaging privacy policy</a></p>
      </article>
<article id="ar" lang="ar" dir="rtl" aria-labelledby="title-ar">
        <header>
          <h2 id="title-ar" className="page-title">تعليمات حذف البيانات</h2>
          <p className="subtitle"><bdi>Disruptive Technologies</bdi> · الكويت</p>
        </header>
        <section>
          <h3>أرسل طلبك</h3>
          <ol>
            <li>راسلنا على <a href="mailto:aziz@disruptv.tech?subject=Disruptive%20Messaging%20data%20deletion"><bdi>aziz@disruptv.tech</bdi></a> واكتب في عنوان الرسالة <strong>طلب حذف بيانات <bdi>Disruptive Messaging</bdi></strong>.</li>
            <li>اذكر رقم واتساب الذي استخدمته مع رمز الدولة، والتاريخ التقريبي للمحادثة إذا كنت تتذكره. ولطلبات حسابات المشغّلين، اذكر اسم مساحة العمل والبريد الإلكتروني المهني الذي استخدمته.</li>
            <li>حدّد إن كان طلبك يشمل جميع المعلومات التي نحتفظ بها عن استخدامك للمنصة، أو سجلات معيّنة. يرجى استبعاد كلمات المرور ورموز التحقق ومفاتيح الوصول والبيانات المالية ووثائق الهوية من رسالتك الأولى.</li>
          </ol>
        </section>
        <section>
          <h3>كيف نعالج طلبك</h3>
          <p>يراجع فريقنا الطلبات مباشرة. وقد نطلب منك تأكيد سيطرتك على الرقم أو الحساب المعني باستخدام المعلومات اللازمة للتحقق فقط. بعد التحقق، نحدّد سجلات الرسائل وإجابات النماذج والمعلومات المرتبطة التي نحتفظ بها، ثم نحذف البيانات المؤهلة أو نزيل ما يعرّف بهويتك منها بحسب مقتضى الحال. ونبلغك بالنتيجة ونبيّن أي معلومات يلزم الاحتفاظ بها وسبب ذلك.</p>
          <p>نُعالج كل طلب على حدة. ويتوقف الوقت اللازم على التحقق من الهوية ونطاق السجلات وأي متطلبات قانونية. ولا توفر التجربة الحالية مدة ثابتة مضمونة للرد أو لإتمام الطلب؛ وتظل أي مهلة يفرضها القانون المعمول به واجبة التطبيق. ولمتابعة حالة طلبك، راسلنا على <a href="mailto:aziz@disruptv.tech"><bdi>aziz@disruptv.tech</bdi></a>.</p>
          <p>لا يؤدي حذف السجلات المؤهلة من قاعدة البيانات النشطة إلى محو المعلومات فوراً من نسخ الاستعادة المشفّرة المحفوظة بصورة منفصلة. وعند وجود تلك النسخ، تظل مقيّدة الوصول وقد تتضمن معلومات متبقية إلى حين إخراجها من الاستخدام. ولا تتبع التجربة الحالية جدولاً ثابتاً للحذف التلقائي لنسخ الاستعادة، لذلك لا نضمن محوها خلال عدد محدد من الأيام. ويغطي الطلب السجلات التي تحتفظ بها <bdi>Disruptive Technologies</bdi>. ولإدارة النسخ التي يحتفظ بها واتساب أو المخزّنة على جهازك، استخدم أدوات واتساب أو تواصل مع دعمه.</p>
        </section>
        <p><a href="/disruptive-messaging/privacy#ar">اطّلع على سياسة خصوصية <bdi>Disruptive Messaging</bdi></a></p>
      </article>
   </div>
  </div>
 )
}
