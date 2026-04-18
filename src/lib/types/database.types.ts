export type Database = {
  public: {
    Tables: {
      applications: {
        Row: {
          id: string;
          company: string;
          role: string;
          link: string | null;
          stack: string[] | null;
          salary_estimated: number | null;
          status: ApplicationStatus;
          applied_at: string;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company: string;
          role: string;
          link?: string | null;
          stack?: string[] | null;
          salary_estimated?: number | null;
          status?: ApplicationStatus;
          applied_at?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company?: string;
          role?: string;
          link?: string | null;
          stack?: string[] | null;
          salary_estimated?: number | null;
          status?: ApplicationStatus;
          applied_at?: string;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};

export type ApplicationStatus =
  | "applied"
  | "screening"
  | "interview"
  | "offer"
  | "rejected"
  | "withdrawn";

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  "applied",
  "screening",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
];

export type Application = Database["public"]["Tables"]["applications"]["Row"];
