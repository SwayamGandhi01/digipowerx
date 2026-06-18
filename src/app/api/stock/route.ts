import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const apiKey = process.env.MASSIVE_API_KEY;
    if (!apiKey) {
      throw new Error('MASSIVE_API_KEY environment variable is not configured');
    }

    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol')?.toUpperCase() || 'DGXX';
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json(
        { error: 'Date parameter is required (YYYY-MM-DD format)' },
        { status: 400 }
      );
    }

    const dailyUrl = `https://api.massive.com/v1/open-close/${symbol}/${date}?adjusted=true&apiKey=${apiKey}`;
    const response = await fetch(dailyUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store', // Disable caching to fetch real-time
    });

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: 'No data available for the specified date' },
          { status: 404 }
        );
      }
      throw new Error(`Polygon API returned ${response.status}`);
    }

    const data = await response.json();

    const responsePayload = {
      status: 'OK',
      symbol,
      open: data.open,
      high: data.high,
      low: data.low,
      close: data.close,
      volume: data.volume,
      afterHours: data.afterHours,
      preMarket: data.preMarket,
      date,
      source: 'polygon',
    };

    return NextResponse.json(responsePayload, {
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Error fetching historical stock directly:', error);
    return NextResponse.json(
      {
        error: 'Failed to fetch stock data',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
