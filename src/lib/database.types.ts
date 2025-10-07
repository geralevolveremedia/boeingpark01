export interface Database {
  public: {
    Tables: {
      services: {
        Row: {
          id: string;
          name: string;
          description: string;
          icon: string;
          features: string[];
          is_active: boolean;
          display_order: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['services']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['services']['Insert']>;
      };
      parking_options: {
        Row: {
          id: string;
          name: string;
          description: string;
          base_price_per_day: number;
          features: string[];
          image_url: string | null;
          is_available: boolean;
          capacity: number;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['parking_options']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['parking_options']['Insert']>;
      };
      additional_services: {
        Row: {
          id: string;
          name: string;
          description: string;
          price: number;
          icon: string;
          is_available: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['additional_services']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['additional_services']['Insert']>;
      };
      bookings: {
        Row: {
          id: string;
          booking_reference: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          parking_option_id: string;
          start_date: string;
          end_date: string;
          total_days: number;
          vehicle_make: string;
          vehicle_model: string;
          vehicle_plate: string;
          flight_number: string | null;
          additional_services: string[];
          total_price: number;
          status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
          special_requests: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['bookings']['Row'], 'id' | 'booking_reference' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['bookings']['Insert']>;
      };
      testimonials: {
        Row: {
          id: string;
          customer_name: string;
          rating: number;
          comment: string;
          service_date: string | null;
          is_featured: boolean;
          is_approved: boolean;
          photo_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['testimonials']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['testimonials']['Insert']>;
      };
      pricing_rules: {
        Row: {
          id: string;
          parking_option_id: string;
          min_days: number;
          max_days: number | null;
          discount_percentage: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['pricing_rules']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['pricing_rules']['Insert']>;
      };
      gallery_images: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          image_url: string;
          category: 'facility' | 'parking' | 'shuttle' | 'valet' | 'security';
          display_order: number;
          is_featured: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['gallery_images']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['gallery_images']['Insert']>;
      };
    };
  };
}
