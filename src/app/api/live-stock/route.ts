import { NextResponse } from 'next/server';

export const revalidate = 0; // Don't cache this route statically

export async function GET(request: Request) {
  try {
    const apiKey = process.env.MASSIVE_API_KEY;
    if (!apiKey) {
      throw new Error('MASSIVE_API_KEY environment variable is not configured');
    }

    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol')?.toUpperCase() || 'DGXX';

    const now = new Date();
    const today = now.toISOString().split('T')[0];

    // With paid real-time plan ($199), use the best endpoints available
    const snapshotUrl = `https://api.massive.com/v2/snapshot/locale/us/markets/stocks/tickers/${symbol}?apiKey=${apiKey}`;
    const quoteUrl = `https://api.massive.com/v3/quotes/${symbol}?limit=1&order=desc&apiKey=${apiKey}`;
    const lastTradeUrl = `https://api.massive.com/v3/trades/${symbol}?limit=1&order=desc&apiKey=${apiKey}`;
    const dailyUrl = `https://api.massive.com/v1/open-close/${symbol}/${today}?adjusted=true&apiKey=${apiKey}`;

    const [snapshotRes, quoteRes, tradeRes, dailyRes] = await Promise.all([
      fetch(snapshotUrl).catch(() => null),
      fetch(quoteUrl).catch(() => null),
      fetch(lastTradeUrl).catch(() => null),
      fetch(dailyUrl).catch(() => null),
    ]);

    const snapshotOk = snapshotRes?.ok;
    const quoteOk = quoteRes?.ok;
    const tradeOk = tradeRes?.ok;
    const dailyOk = dailyRes?.ok;

    if (!snapshotOk && !quoteOk && !tradeOk && !dailyOk) {
      const statuses = {
        snapshot: snapshotRes?.status,
        quote: quoteRes?.status,
        trade: tradeRes?.status,
        daily: dailyRes?.status
      };
      
      let errorBody = '';
      if (snapshotRes && !snapshotRes.ok) errorBody = await snapshotRes.text();
      else if (dailyRes && !dailyRes.ok) errorBody = await dailyRes.text();

      console.error('API failed. Statuses:', statuses, 'Body:', errorBody);
      throw new Error(`Unable to fetch stock data from any source. API Key used: ${apiKey.substring(0, 5)}... Statuses: ${JSON.stringify(statuses)}. Body: ${errorBody.substring(0, 100)}`);
    }

    const snapshotData = snapshotOk ? await snapshotRes.json() : null;
    const quoteData = quoteOk ? await quoteRes.json() : null;
    const tradeData = tradeOk ? await tradeRes.json() : null;
    const dailyData = dailyOk ? await dailyRes.json() : null;

    const snapshot = snapshotData?.ticker;
    const quote = quoteData?.results?.[0];
    const trade = tradeData?.results?.[0];
    const daily = dailyData;

    const livePrice =
      Number(quote?.ask_price) ||
      Number(trade?.price) ||
      Number(quote?.bid_price) ||
      Number(snapshot?.day?.c) ||
      Number(snapshot?.min?.c) ||
      Number(snapshot?.lastTrade?.p) ||
      Number(daily?.close) ||
      Number(daily?.afterHours) ||
      Number(daily?.high) ||
      Number(daily?.open);

    const openPrice =
      Number(snapshot?.day?.o) ||
      Number(daily?.open) ||
      Number(trade?.price) ||
      null;

    const volume =
      Number(snapshot?.day?.v) ||
      Number(daily?.volume) ||
      Number(trade?.size) ||
      0;

    const high =
      Number(snapshot?.day?.h) ||
      Number(daily?.high) ||
      livePrice ||
      null;

    const low =
      Number(snapshot?.day?.l) ||
      Number(daily?.low) ||
      livePrice ||
      null;

    const previousClose =
      Number(snapshot?.prevDay?.c) ||
      Number(daily?.previousClose) ||
      null;

    const bidPrice = Number(quote?.bid_price) || null;
    const askPrice = Number(quote?.ask_price) || null;
    const spread = bidPrice && askPrice ? Number((askPrice - bidPrice).toFixed(4)) : null;

    if (!livePrice) {
      throw new Error('Stock price unavailable at this time');
    }

    const change = openPrice ? livePrice - openPrice : 0;
    const changePercent = openPrice ? (change / openPrice) * 100 : 0;

    let lastUpdated;
    try {
      const quoteTime = quote?.sip_timestamp;
      const tradeTime = trade?.sip_timestamp || trade?.participant_timestamp;
      const snapshotTime = snapshot?.updated || snapshot?.lastTrade?.t;

      const timestamp = quoteTime || tradeTime || snapshotTime;

      if (timestamp) {
        const ms = timestamp > 10000000000000 ? Math.floor(timestamp / 1000000) : timestamp;
        const date = new Date(ms);
        lastUpdated = isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
      } else {
        lastUpdated = new Date().toISOString();
      }
    } catch {
      lastUpdated = new Date().toISOString();
    }

    const dataSource = quote?.bid_price
      ? 'realtime_quote'
      : trade?.price
      ? 'realtime_trade'
      : snapshot?.day?.c
      ? 'snapshot'
      : 'end_of_day';

    const responsePayload: any = {
      symbol,
      price: Number(livePrice.toFixed(4)),
      open: openPrice !== null ? Number(openPrice.toFixed(4)) : null,
      high: high !== null ? Number(high.toFixed(4)) : null,
      low: low !== null ? Number(low.toFixed(4)) : null,
      volume,
      previousClose,
      change: Number(change.toFixed(4)),
      changePercent: Number(changePercent.toFixed(4)),
      lastUpdated,
      source: dataSource,
    };

    if (bidPrice && askPrice) {
      responsePayload.bidPrice = bidPrice;
      responsePayload.askPrice = askPrice;
      responsePayload.spread = spread;
    }

    return NextResponse.json(responsePayload, {
      headers: {
        'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('Error fetching live stock directly:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch stock data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
