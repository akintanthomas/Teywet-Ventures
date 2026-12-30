import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type Relationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

type Table<
  Row,
  Insert,
  Relationships extends Relationship[] = [],
> = {
  Row: Row;
  Insert: Insert;
  Update: Partial<Row>;
  Relationships: Relationships;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<
        {
          id: string;
          role: "student" | "instructor" | "corporate_client" | "admin";
          full_name: string;
          email: string | null;
          phone: string | null;
          organization: string | null;
          created_at: string;
          updated_at: string;
        },
        {
          id: string;
          role?: "student" | "instructor" | "corporate_client" | "admin";
          full_name?: string;
          email?: string | null;
          phone?: string | null;
          organization?: string | null;
          created_at?: string;
          updated_at?: string;
        }
      >;
      courses: Table<
        {
          id: string;
          slug: string;
          title: string;
          description: string;
          category: string;
          duration_weeks: number | null;
          delivery_mode: "hybrid" | "on_site" | "online";
          tuition_ngn: number | null;
          tuition_usd: number | null;
          certification_level: string | null;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          slug: string;
          title: string;
          description?: string;
          category: string;
          duration_weeks?: number | null;
          delivery_mode?: "hybrid" | "on_site" | "online";
          tuition_ngn?: number | null;
          tuition_usd?: number | null;
          certification_level?: string | null;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        }
      >;
      enrollments: Table<
        {
          id: string;
          student_id: string;
          course_id: string;
          status: "pending" | "active" | "completed" | "cancelled";
          progress_percent: number;
          payment_status: "pending" | "paid" | "failed" | "refunded";
          payment_provider: "paystack" | "flutterwave" | null;
          payment_reference: string | null;
          provider_transaction_id: string | null;
          payment_region: "Nigeria" | "West Africa" | "International" | null;
          payment_currency: "NGN" | "USD" | null;
          payment_amount: number | null;
          enrolled_at: string;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          student_id: string;
          course_id: string;
          status?: "pending" | "active" | "completed" | "cancelled";
          progress_percent?: number;
          payment_status?: "pending" | "paid" | "failed" | "refunded";
          payment_provider?: "paystack" | "flutterwave" | null;
          payment_reference?: string | null;
          provider_transaction_id?: string | null;
          payment_region?: "Nigeria" | "West Africa" | "International" | null;
          payment_currency?: "NGN" | "USD" | null;
          payment_amount?: number | null;
          enrolled_at?: string;
          created_at?: string;
          updated_at?: string;
        }
      >;
      certificates: Table<
        {
          id: string;
          enrollment_id: string;
          graduate_profile_id: string;
          course_id: string;
          verification_code: string;
          issued_at: string;
          valid_until: string | null;
          status: "valid" | "revoked" | "expired";
          created_at: string;
        },
        {
          id?: string;
          enrollment_id: string;
          graduate_profile_id: string;
          course_id: string;
          verification_code: string;
          issued_at?: string;
          valid_until?: string | null;
          status?: "valid" | "revoked" | "expired";
          created_at?: string;
        },
        [
          {
            foreignKeyName: "certificates_graduate_profile_id_fkey";
            columns: ["graduate_profile_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "certificates_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ]
      >;
      rfq_submissions: Table<
        {
          id: string;
          company_name: string;
          contact_person: string;
          email: string;
          phone: string;
          country_region: "Nigeria" | "West Africa" | "International";
          department: string;
          project_timeline: string;
          project_description: string;
          uploaded_file_urls: string[];
          status: "new" | "reviewing" | "quoted" | "closed";
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          company_name: string;
          contact_person: string;
          email: string;
          phone: string;
          country_region: "Nigeria" | "West Africa" | "International";
          department: string;
          project_timeline: string;
          project_description: string;
          uploaded_file_urls?: string[];
          status?: "new" | "reviewing" | "quoted" | "closed";
          created_at?: string;
          updated_at?: string;
        }
      >;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export class SupabaseConfigurationError extends Error {
  constructor(variable: string) {
    super(`Missing required Supabase environment variable: ${variable}`);
    this.name = "SupabaseConfigurationError";
  }
}

let adminClient: SupabaseClient<Database> | undefined;

export function getSupabaseAdminClient() {
  if (adminClient) {
    return adminClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) {
    throw new SupabaseConfigurationError("NEXT_PUBLIC_SUPABASE_URL");
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceRoleKey) {
    throw new SupabaseConfigurationError("SUPABASE_SERVICE_ROLE_KEY");
  }

  adminClient = createClient<Database>(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });

  return adminClient;
}
