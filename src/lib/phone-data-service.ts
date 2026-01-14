import { Phone, getPhonesByBudget, getPhonesByBrand, searchPhones, comparePhones } from '@/data/phones';
import { supabase, PhoneRow } from './supabase';

export interface PhoneDataService {
  getAllPhones(): Promise<Phone[]>;
  getPhonesByBudget(maxPrice: number): Promise<Phone[]>;
  getPhonesByBrand(brand: string): Promise<Phone[]>;
  searchPhones(query: string): Promise<Phone[]>;
  getPhoneById(id: string): Promise<Phone | null>;
  comparePhones(phoneIds: string[]): Promise<Phone[]>;
}

class JSONPhoneDataService implements PhoneDataService {
  async getAllPhones(): Promise<Phone[]> {
    // Import phones dynamically to avoid circular dependencies
    const { phones } = await import('@/data/phones');
    return phones;
  }

  async getPhonesByBudget(maxPrice: number): Promise<Phone[]> {
    return getPhonesByBudget(maxPrice);
  }

  async getPhonesByBrand(brand: string): Promise<Phone[]> {
    return getPhonesByBrand(brand);
  }

  async searchPhones(query: string): Promise<Phone[]> {
    return searchPhones(query);
  }

  async getPhoneById(id: string): Promise<Phone | null> {
    const { getPhoneById } = await import('@/data/phones');
    return getPhoneById(id) || null;
  }

  async comparePhones(phoneIds: string[]): Promise<Phone[]> {
    return comparePhones(phoneIds);
  }
}

class SupabasePhoneDataService implements PhoneDataService {
  constructor() {
    if (!supabase) {
      throw new Error('Supabase client not initialized. Please check your environment variables.');
    }
  }

  private convertRowToPhone(row: PhoneRow): Phone {
    return {
      id: row.id,
      name: row.name,
      brand: row.brand,
      price: row.price,
      currency: row.currency,
      image: row.image,
      specs: {
        display: row.display,
        processor: row.processor,
        ram: row.ram,
        storage: row.storage,
        camera: {
          rear: row.rear_camera,
          front: row.front_camera,
          features: row.camera_features
        },
        battery: row.battery,
        charging: row.charging,
        os: row.os,
        weight: row.weight,
        dimensions: row.dimensions,
        colors: row.colors,
        features: row.features
      },
      rating: row.rating,
      reviews: row.reviews,
      availability: row.availability,
      launchDate: row.launch_date,
      category: row.category
    };
  }

  async getAllPhones(): Promise<Phone[]> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .order('rating', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      return data?.map(row => this.convertRowToPhone(row)) || [];
    } catch (error) {
      console.error('Error fetching phones from Supabase:', error);
      throw error;
    }
  }

  async getPhonesByBudget(maxPrice: number): Promise<Phone[]> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .lte('price', maxPrice)
        .order('rating', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      return data?.map(row => this.convertRowToPhone(row)) || [];
    } catch (error) {
      console.error('Error fetching phones by budget from Supabase:', error);
      throw error;
    }
  }

  async getPhonesByBrand(brand: string): Promise<Phone[]> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .ilike('brand', brand)
        .order('rating', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      return data?.map(row => this.convertRowToPhone(row)) || [];
    } catch (error) {
      console.error('Error fetching phones by brand from Supabase:', error);
      throw error;
    }
  }

  async searchPhones(query: string): Promise<Phone[]> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .or(`name.ilike.%${query}%,brand.ilike.%${query}%,display.ilike.%${query}%,processor.ilike.%${query}%`)
        .order('rating', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      return data?.map(row => this.convertRowToPhone(row)) || [];
    } catch (error) {
      console.error('Error searching phones in Supabase:', error);
      throw error;
    }
  }

  async getPhoneById(id: string): Promise<Phone | null> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return null;
      }

      return data ? this.convertRowToPhone(data) : null;
    } catch (error) {
      console.error('Error fetching phone by ID from Supabase:', error);
      return null;
    }
  }

  async comparePhones(phoneIds: string[]): Promise<Phone[]> {
    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }
      
      const { data, error } = await supabase
        .from('phones')
        .select('*')
        .in('id', phoneIds);

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      return data?.map(row => this.convertRowToPhone(row)) || [];
    } catch (error) {
      console.error('Error comparing phones in Supabase:', error);
      throw error;
    }
  }
}

// Factory function to create the appropriate service
export function createPhoneDataService(): PhoneDataService {
  const useSupabase = process.env.NEXT_PUBLIC_USE_SUPABASE === 'true';
  
  if (useSupabase && supabase) {
    console.log('Using Supabase for phone data');
    return new SupabasePhoneDataService();
  } else {
    if (useSupabase && !supabase) {
      console.warn('Supabase requested but not configured. Falling back to JSON data.');
    } else {
      console.log('Using JSON for phone data');
    }
    return new JSONPhoneDataService();
  }
}

// Export singleton instance
export const phoneDataService = createPhoneDataService();
