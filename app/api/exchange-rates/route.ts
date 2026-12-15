import { NextResponse } from 'next/server';

// Cache rates for 1 hour to avoid hitting API limits
export const revalidate = 3600;

const FALLBACK_RATES: Record<string, number> = {
  USD:1,EUR:0.92,GBP:0.79,JPY:149.5,AUD:1.53,CAD:1.36,CHF:0.88,CNY:7.24,
  INR:83.12,MXN:17.05,SGD:1.34,HKD:7.81,NZD:1.63,KRW:1319,SEK:10.52,
  NOK:10.65,DKK:6.86,ZAR:18.9,BRL:4.97,AED:3.67,PKR:278,BDT:110,
  LKR:325,NPR:133,THB:35,VND:24500,IDR:15600,PHP:56,MYR:4.7,
  TRY:30.5,SAR:3.75,QAR:3.64,KWD:0.308,BHD:0.376,OMR:0.385,
  EGP:30.9,NGN:775,KES:150,GHS:12.1,MAD:10.1,TND:3.1,ZMW:21,
  UAH:36.5,CZK:22.8,PLN:4.0,HUF:360,RON:4.6,HRK:7.1,BGN:1.8,
  RUB:90,ILS:3.7,JOD:0.709,LBP:15000,IQD:1310,IRR:42000,
  AFN:71,AZN:1.7,AMD:400,GEL:2.7,KZT:450,UZS:12300,
  TWD:31.5,HKD2:7.81,MOP:8.0,BND:1.34,KHR:4100,LAK:20000,MMK:2100,
  NZD2:1.63,FJD:2.25,PGK:3.7,SBD:8.5,VUV:120,WST:2.75,
  ARS:350,CLP:850,COP:3900,PEN:3.7,VES:35,UYU:39,PYG:7300,
  BOB:6.9,GTQ:7.9,HNL:24.7,NIO:36.5,CRC:530,PAB:1.0,DOP:57,
  CUP:24,JMD:155,TTD:6.8,BBD:2.0,XCD:2.7,BSD:1.0,BZD:2.0,
};

export async function GET() {
  try {
    // Free tier — no API key needed for basic rates
    const r = await fetch('https://api.exchangerate-api.com/v4/latest/USD', {
      next: { revalidate: 3600 },
    });
    if (!r.ok) throw new Error('API error');
    const data = await r.json();
    return NextResponse.json({ rates: data.rates, source: 'live', base: 'USD' });
  } catch {
    return NextResponse.json({ rates: FALLBACK_RATES, source: 'fallback', base: 'USD' });
  }
}
