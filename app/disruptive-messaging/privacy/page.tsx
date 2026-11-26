import type { Metadata } from "next"
import styles from "../legal.module.css"

export const metadata: Metadata = {
  title: "Privacy policy | Disruptive Messaging",
  description: "How Disruptive Technologies handles personal information in the Disruptive Messaging pilot.",
  alternates: { canonical: "https://www.disruptv.tech/disruptive-messaging/privacy" },
}

export default function LegalPage() {
 return (
  <div className={styles.document}>
   <aside className={styles.contents} aria-label="On this page">
    <p>On this page</p>
    <a href="#section-1">Who we are</a>
<a href="#section-2">Information we handle</a>
<a href="#section-3">How we use the information</a>
<a href="#section-4">Who receives the information</a>
<a href="#section-5">Storage, security and retention</a>
<a href="#section-6">Your choices and contact</a>
    <a href="#ar" lang="ar" dir="rtl">النسخة العربية ↓</a>
   </aside>
   <div className={styles.articles}>
<article id="en" lang="en" dir="ltr" aria-labelledby="title">
        <header>
          <h1 id="title">Privacy policy</h1>
          <p className="subtitle">Disruptive Technologies · Kuwait</p>
        </header>
        <section>
          <h2 id="section-1">Who we are</h2>
          <p>Disruptive Technologies operates Disruptive Messaging and is responsible for the personal information it handles in this pilot. This policy applies when you contact the pilot WhatsApp number, use a pilot WhatsApp Flow, use the private dashboard as an authorized operator, or contact us about the pilot.</p>
          <p>The pilot is limited to testing our own WhatsApp messaging, delivery tracking and interactive Flows. The booking Flow uses sample availability and records a test submission. Access to the dashboard is restricted to authorized operators.</p>
        </section>
        <section>
          <h2 id="section-2">Information we handle</h2>
          <ul>
            <li><strong>Contact and conversation information</strong> includes your WhatsApp number or business-scoped WhatsApp identifier, profile name when supplied by WhatsApp, messages and attachments you choose to send, and any Flow selections or answers you submit.</li>
            <li><strong>Delivery and operational records</strong> include account, message and conversation identifiers, timestamps, delivery or error statuses, and technical information used to route messages, detect duplicates and diagnose failures.</li>
            <li><strong>Operator and support information</strong> includes access roles, administrative actions, audit records and the contact details and information you provide when contacting support. The public policy pages use standard server requests to deliver the pages and keep the service reliable.</li>
          </ul>
        </section>
        <section>
          <h2 id="section-3">How we use the information</h2>
          <p>We use it to receive and respond to messages, display them to authorized operators, run the pilot Flow, link delivery statuses to the right message, respond to support and privacy requests, protect the service and investigate problems. We also use information as required to meet legal obligations. Where consent is required for a use, you can withdraw it by contacting us.</p>
        </section>
        <section>
          <h2 id="section-4">Who receives the information</h2>
          <p>WhatsApp and Meta provide the WhatsApp Business Platform, which we integrate with directly through Meta’s official WhatsApp Cloud API, and transmit the messages, Flow exchanges and delivery status updates. Hostinger provides the virtual server infrastructure on which we operate the Disruptive Messaging pilot and its private database. Vercel separately hosts our public company website and these legal pages, processing the technical requests needed to deliver them. The public website is separate from the pilot messaging application and its database. Authorized operators and technical staff may access information as needed for their work. We may disclose information where required by law.</p>
          <p>Providers may process information outside Kuwait. WhatsApp also handles personal information independently when you use its service. <a href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy policy</a> · <a href="https://www.hostinger.com/legal/dpa">Hostinger data processing information</a> · <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a></p>
        </section>
        <section>
          <h2 id="section-5">Storage, security and retention</h2>
          <p>We store pilot records in a private database. Application-level encryption protects message payloads, stored contact identifiers and integration credentials. We use HTTPS for public endpoints, authenticate incoming WhatsApp events, and restrict access to the dashboard and its workspaces.</p>
          <p>We retain pilot records while they are needed to respond to messages, validate the service, investigate issues, manage privacy requests or meet legal obligations. Pilot conversations are reviewed individually for deletion; the current pilot does not apply a fixed automatic retention period to conversation records. Operational logs rotate according to file-size limits rather than a guaranteed number of days.</p>
          <p>Where recovery copies exist, they are encrypted and access-restricted. Deleting records from the active database does not immediately erase information in separately held recovery copies. Residual information may remain until those copies are retired. The current pilot has no fixed automatic backup-deletion schedule; we do not promise that recovery copies are erased within a specified number of days.</p>
        </section>
        <section>
          <h2 id="section-6">Your choices and contact</h2>
          <p>You can ask about the information we hold and request a copy, correction or deletion, or exercise other rights available under applicable law. We may ask for proportionate verification before releasing or removing information. Email <a href="mailto:aziz@disruptv.tech">aziz@disruptv.tech</a> or follow the <a href="/disruptive-messaging/data-deletion">data deletion instructions</a>.</p>
        </section>
      </article>
<article id="ar" lang="ar" dir="rtl" aria-labelledby="title-ar">
        <header>
          <h2 id="title-ar" className="page-title">سياسة الخصوصية</h2>
          <p className="subtitle"><bdi>Disruptive Technologies</bdi> · الكويت</p>
        </header>
        <section>
          <h3>من نحن</h3>
          <p>تشغّل شركة <bdi>Disruptive Technologies</bdi> منصة <bdi>Disruptive Messaging</bdi> وهي مسؤولة عن المعلومات الشخصية التي تعالجها في هذه المرحلة التجريبية. تسري هذه السياسة عند مراسلة رقم واتساب المخصص للتجربة، أو استخدام أحد نماذج واتساب التفاعلية، أو استخدام لوحة التحكم الخاصة بصفتك مشغّلاً مخوّلاً، أو التواصل معنا بشأن التجربة.</p>
          <p>تقتصر التجربة على اختبار نظام المراسلة الخاص بنا عبر واتساب، وتتبع التسليم، والنماذج التفاعلية. يعرض نموذج الحجز مواعيد تجريبية ويسجل إرسالاً تجريبياً. ويقتصر الوصول إلى لوحة التحكم على المشغّلين المخوّلين.</p>
        </section>
        <section>
          <h3>المعلومات التي نعالجها</h3>
          <ul>
            <li><strong>معلومات التواصل والمحادثات:</strong> رقم واتساب أو المعرّف الذي يخصصه واتساب لنشاطنا، واسم ملفك الشخصي إذا أرسله واتساب، والرسائل والمرفقات التي تختار إرسالها، والاختيارات أو الإجابات التي ترسلها عبر النماذج التفاعلية.</li>
            <li><strong>سجلات التسليم والتشغيل:</strong> معرّفات الحسابات والرسائل والمحادثات، وأوقات الأحداث، وحالات التسليم والأخطاء، والمعلومات التقنية اللازمة لتوجيه الرسائل واكتشاف التكرار وتشخيص الأعطال.</li>
            <li><strong>معلومات المشغّلين والدعم:</strong> أدوار الوصول والإجراءات الإدارية وسجلات التدقيق، وبيانات الاتصال والمعلومات التي تقدمها عند طلب الدعم. تستخدم صفحات السياسة العامة طلبات الخادم المعتادة لعرض الصفحات والحفاظ على موثوقية الخدمة.</li>
          </ul>
        </section>
        <section>
          <h3>كيف نستخدم المعلومات</h3>
          <p>نستخدم المعلومات لاستقبال الرسائل والرد عليها وعرضها للمشغّلين المخوّلين، وتشغيل النموذج التجريبي، وربط حالات التسليم بالرسائل الصحيحة، والاستجابة لطلبات الدعم والخصوصية، وحماية الخدمة والتحقيق في الأعطال. ونستخدم المعلومات عند الحاجة للوفاء بالالتزامات القانونية. وإذا كان أحد الاستخدامات يتطلب موافقتك، يمكنك سحبها بالتواصل معنا.</p>
        </section>
        <section>
          <h3>الجهات التي تتلقى المعلومات</h3>
          <p>يوفّر واتساب وميتا منصة واتساب للأعمال، ونتكامل معها مباشرة عبر واجهة <bdi>WhatsApp Cloud API</bdi> الرسمية من ميتا، وينقلان الرسائل وتبادلات بيانات النماذج وتحديثات حالة التسليم. وتوفر <bdi>Hostinger</bdi> البنية التحتية للخادم الافتراضي الذي نشغّل عليه تجربة <bdi>Disruptive Messaging</bdi> وقاعدة بياناتها الخاصة. وتستضيف <bdi>Vercel</bdi> بصورة منفصلة موقع الشركة العام وصفحات السياسات هذه، وتعالج الطلبات التقنية اللازمة لعرضها. ويُعد الموقع العام منفصلاً عن تطبيق المراسلة التجريبي وقاعدة بياناته. ويمكن للمشغّلين والموظفين الفنيين المخوّلين الاطلاع على المعلومات بحسب الحاجة لأداء مهامهم. وقد نفصح عن المعلومات إذا تطلب القانون ذلك.</p>
          <p>قد يعالج مزوّدو الخدمات المعلومات خارج الكويت. ويعالج واتساب أيضاً معلومات شخصية بصورة مستقلة عند استخدامك لخدمته. <a href="https://www.whatsapp.com/legal/privacy-policy">سياسة خصوصية واتساب</a> · <a href="https://www.hostinger.com/legal/dpa">معلومات معالجة البيانات لدى <bdi>Hostinger</bdi></a> · <a href="https://vercel.com/legal/privacy-policy">سياسة خصوصية <bdi>Vercel</bdi></a></p>
        </section>
        <section>
          <h3>التخزين والأمان والاحتفاظ</h3>
          <p>نخزّن سجلات التجربة في قاعدة بيانات خاصة. ويُستخدم التشفير على مستوى التطبيق لحماية محتوى الرسائل ومعرّفات الاتصال المخزّنة وبيانات اعتماد التكامل. ونستخدم بروتوكول <bdi>HTTPS</bdi> لنقاط الاتصال العامة، ونتحقق من صحة أحداث واتساب الواردة، ونقيّد الوصول إلى لوحة التحكم ومساحات العمل.</p>
          <p>نحتفظ بسجلات التجربة ما دامت لازمة للرد على الرسائل أو التحقق من الخدمة أو التحقيق في الأعطال أو معالجة طلبات الخصوصية أو الوفاء بالتزامات قانونية. ونراجع حذف محادثات التجربة لكل حالة على حدة؛ ولا تُطبّق التجربة الحالية مدة احتفاظ ثابتة تؤدي إلى الحذف التلقائي لسجلات المحادثات. وتُدوّر السجلات التشغيلية وفق حدود حجم الملفات، وليس وفق عدد مضمون من الأيام.</p>
          <p>عند وجود نسخ للاستعادة، تكون مشفّرة ومقيّدة الوصول. ولا يؤدي حذف السجلات من قاعدة البيانات النشطة إلى محو المعلومات فوراً من نسخ الاستعادة المحفوظة بصورة منفصلة. وقد تبقى فيها بعض المعلومات إلى حين إخراج تلك النسخ من الاستخدام. ولا تتبع التجربة الحالية جدولاً ثابتاً للحذف التلقائي لنسخ الاستعادة، ولا نَعِد بمحوها خلال عدد محدد من الأيام.</p>
        </section>
        <section>
          <h3>خياراتك والتواصل معنا</h3>
          <p>يمكنك الاستفسار عن المعلومات التي نحتفظ بها وطلب نسخة منها أو تصحيحها أو حذفها، أو ممارسة الحقوق الأخرى التي يتيحها القانون المعمول به. وقد نطلب تحققاً متناسباً قبل الإفصاح عن المعلومات أو حذفها. راسلنا على <a href="mailto:aziz@disruptv.tech"><bdi>aziz@disruptv.tech</bdi></a> أو اتبع <a href="/disruptive-messaging/data-deletion#ar">تعليمات حذف البيانات</a>.</p>
        </section>
      </article>
   </div>
  </div>
 )
}
