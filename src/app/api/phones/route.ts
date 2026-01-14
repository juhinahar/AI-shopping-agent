import { NextRequest, NextResponse } from 'next/server';
import { phoneDataService } from '@/lib/phone-data-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get('brand');
    const search = searchParams.get('search');
    const budget = searchParams.get('budget');
    const limit = parseInt(searchParams.get('limit') || '10');

    let phones = [];

    if (brand) {
      // Get phones by brand
      phones = await phoneDataService.getPhonesByBrand(brand);
    } else if (search) {
      // Search phones
      phones = await phoneDataService.searchPhones(search);
    } else if (budget) {
      // Get phones by budget
      const maxPrice = parseInt(budget);
      phones = await phoneDataService.getPhonesByBudget(maxPrice);
    } else {
      // Get all phones
      phones = await phoneDataService.getAllPhones();
    }

    // Apply limit
    phones = phones.slice(0, limit);

    return NextResponse.json({
      success: true,
      data: phones,
      count: phones.length,
      source: process.env.NEXT_PUBLIC_USE_SUPABASE === 'true' ? 'supabase' : 'json'
    });

  } catch (error) {
    console.error('Phones API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch phone data',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
