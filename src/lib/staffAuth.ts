import { createHash, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions, isOwnerEmail } from '@/lib/auth';

const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
// เก็บในหน่วยความจำของ instance เท่านั้น (ช่วยชะลอการเดา PIN ไม่ใช่การกันแบบสมบูรณ์)
const fails = new Map<string, { count: number; until: number }>();

const digest = (value: string) => createHash('sha256').update(value).digest();

// คืน null เมื่อผ่าน หรือคืน response ที่ปฏิเสธคำขอ
export async function requireStaff(req: NextRequest): Promise<NextResponse | null> {
  const session = await getServerSession(authOptions);
  if (isOwnerEmail(session?.user?.email)) return null;

  const expected = process.env.STAFF_PIN || '';
  if (!/^[0-9]{6,12}$/.test(expected)) {
    return NextResponse.json({ error: 'ยังไม่ได้ตั้งค่า STAFF_PIN (ตัวเลข 6-12 หลัก)' }, { status: 503 });
  }

  const ip = req.headers.get('x-forwarded-for') || 'local';
  const now = Date.now();
  let record = fails.get(ip);
  if (record && record.until <= now) record = undefined;
  if (record && record.count >= MAX_FAILS) {
    return NextResponse.json({ error: 'ใส่ PIN ผิดหลายครั้ง กรุณารอ 15 นาที' }, { status: 429 });
  }

  const given = req.headers.get('x-staff-pin') || '';
  if (given && timingSafeEqual(digest(given), digest(expected))) {
    fails.delete(ip);
    return null;
  }

  if (given) fails.set(ip, { count: (record?.count || 0) + 1, until: now + LOCK_MS });
  return NextResponse.json({ error: 'กรุณาใส่ PIN พนักงาน', code: 'PIN_REQUIRED' }, { status: 401 });
}
