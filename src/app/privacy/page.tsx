import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'นโยบายความเป็นส่วนตัว | StockChecker' };

const sections = [
  {
    title: 'ข้อมูลที่เก็บ',
    items: [
      'ผู้ดูแลสต็อกที่เข้าสู่ระบบด้วย Google: อีเมล ชื่อ และเวลาเข้าสู่ระบบล่าสุด',
      'ชื่อผู้เช็คสต็อกที่พนักงานกรอก และข้อความหมายเหตุตอนแจ้งของหมด',
      'ข้อมูลรายการสินค้าและจำนวนคงเหลือ',
      'หมายเลข IP ใช้ชั่วคราวเพื่อจำกัดความถี่การส่งแจ้งเตือนและการลองใส่ PIN'
    ]
  },
  {
    title: 'การนำข้อมูลไปใช้',
    items: [
      'ตรวจสอบสิทธิ์ผู้ดูแลสต็อก',
      'ส่งอีเมลแจ้งของหมดและรายงานสต็อกให้ผู้ดูแลสต็อก'
    ]
  },
  {
    title: 'บริการภายนอกที่ใช้',
    items: ['Google (เข้าสู่ระบบและส่งอีเมล)', 'MongoDB Atlas (ฐานข้อมูล)', 'Vercel (โฮสต์เว็บ)']
  },
  {
    title: 'คุกกี้และการเก็บในเบราว์เซอร์',
    items: ['คุกกี้สำหรับการเข้าสู่ระบบ', 'PIN พนักงานเก็บไว้ในแท็บที่เปิดอยู่เท่านั้น']
  },
  {
    title: 'การลบข้อมูล',
    items: ['ขอให้ลบข้อมูลได้โดยติดต่อผู้ดูแลระบบของร้าน']
  }
];

export default function PrivacyPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-10 space-y-6 text-slate-900">
      <h1 className="text-xl font-semibold">นโยบายความเป็นส่วนตัวของ StockChecker</h1>
      {sections.map((section) => (
        <section key={section.title} className="space-y-2">
          <h2 className="font-semibold">{section.title}</h2>
          <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
