export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.4";
  };
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string;
          company_id: string | null;
          created_at: string;
          entity_id: string | null;
          entity_type: string;
          id: string;
          ip_address: string | null;
          payload: Json | null;
          user_id: string | null;
        };
        Insert: {
          action: string;
          company_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type: string;
          id?: string;
          ip_address?: string | null;
          payload?: Json | null;
          user_id?: string | null;
        };
        Update: {
          action?: string;
          company_id?: string | null;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string;
          id?: string;
          ip_address?: string | null;
          payload?: Json | null;
          user_id?: string | null;
        };
        Relationships: [];
      };
      companies: {
        Row: {
          address: string | null;
          city: string | null;
          country: string;
          created_at: string;
          created_by: string | null;
          currency: string;
          ein: string | null;
          entity_type: string | null;
          fiscal_year: string;
          id: string;
          name: string;
          phone: string | null;
          state: string | null;
          status: string;
          updated_at: string;
          website: string | null;
          zip: string | null;
        };
        Insert: {
          address?: string | null;
          city?: string | null;
          country?: string;
          created_at?: string;
          created_by?: string | null;
          currency?: string;
          ein?: string | null;
          entity_type?: string | null;
          fiscal_year?: string;
          id?: string;
          name: string;
          phone?: string | null;
          state?: string | null;
          status?: string;
          updated_at?: string;
          website?: string | null;
          zip?: string | null;
        };
        Update: {
          address?: string | null;
          city?: string | null;
          country?: string;
          created_at?: string;
          created_by?: string | null;
          currency?: string;
          ein?: string | null;
          entity_type?: string | null;
          fiscal_year?: string;
          id?: string;
          name?: string;
          phone?: string | null;
          state?: string | null;
          status?: string;
          updated_at?: string;
          website?: string | null;
          zip?: string | null;
        };
        Relationships: [];
      };
      compliance_alerts: {
        Row: {
          company_id: string;
          created_at: string;
          due_date: string | null;
          id: string;
          is_read: boolean;
          is_resolved: boolean;
          message: string;
          severity: string;
          title: string;
          type: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          due_date?: string | null;
          id?: string;
          is_read?: boolean;
          is_resolved?: boolean;
          message: string;
          severity?: string;
          title: string;
          type: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          due_date?: string | null;
          id?: string;
          is_read?: boolean;
          is_resolved?: boolean;
          message?: string;
          severity?: string;
          title?: string;
          type?: string;
        };
        Relationships: [];
      };
      exemption_certificates: {
        Row: {
          certificate_number: string;
          company_id: string;
          created_at: string;
          created_by: string | null;
          customer_email: string | null;
          customer_name: string;
          document_url: string | null;
          exemption_type: string;
          expiry_date: string | null;
          id: string;
          issue_date: string;
          jurisdiction_id: string | null;
          notes: string | null;
          status: string;
          updated_at: string;
        };
        Insert: {
          certificate_number: string;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          customer_email?: string | null;
          customer_name: string;
          document_url?: string | null;
          exemption_type: string;
          expiry_date?: string | null;
          id?: string;
          issue_date: string;
          jurisdiction_id?: string | null;
          notes?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          certificate_number?: string;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          customer_email?: string | null;
          customer_name?: string;
          document_url?: string | null;
          exemption_type?: string;
          expiry_date?: string | null;
          id?: string;
          issue_date?: string;
          jurisdiction_id?: string | null;
          notes?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          email: string;
          full_name: string;
          id: string;
          role: string;
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          email: string;
          full_name: string;
          id: string;
          role?: string;
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          email?: string;
          full_name?: string;
          id?: string;
          role?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tax_jurisdictions: {
        Row: {
          code: string;
          country: string;
          created_at: string;
          id: string;
          is_active: boolean;
          locality: string | null;
          name: string;
          state: string | null;
          type: string;
        };
        Insert: {
          code: string;
          country?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          locality?: string | null;
          name: string;
          state?: string | null;
          type: string;
        };
        Update: {
          code?: string;
          country?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          locality?: string | null;
          name?: string;
          state?: string | null;
          type?: string;
        };
        Relationships: [];
      };
      tax_rates: {
        Row: {
          created_at: string;
          description: string | null;
          effective_date: string;
          expiry_date: string | null;
          id: string;
          jurisdiction_id: string;
          product_category: string;
          rate: number;
        };
        Insert: {
          created_at?: string;
          description?: string | null;
          effective_date: string;
          expiry_date?: string | null;
          id?: string;
          jurisdiction_id: string;
          product_category?: string;
          rate: number;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          effective_date?: string;
          expiry_date?: string | null;
          id?: string;
          jurisdiction_id?: string;
          product_category?: string;
          rate?: number;
        };
        Relationships: [];
      };
      tax_returns: {
        Row: {
          company_id: string;
          created_at: string;
          created_by: string | null;
          due_date: string | null;
          exempt_sales: number;
          filed_at: string | null;
          filing_ref: string;
          filing_reference: string | null;
          id: string;
          jurisdiction_id: string;
          notes: string | null;
          period_end: string;
          period_start: string;
          status: string;
          taxable_sales: number;
          total_sales: number;
          total_tax: number;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          due_date?: string | null;
          exempt_sales?: number;
          filed_at?: string | null;
          filing_ref: string;
          filing_reference?: string | null;
          id?: string;
          jurisdiction_id: string;
          notes?: string | null;
          period_end: string;
          period_start: string;
          status?: string;
          taxable_sales?: number;
          total_sales?: number;
          total_tax?: number;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          due_date?: string | null;
          exempt_sales?: number;
          filed_at?: string | null;
          filing_ref?: string;
          filing_reference?: string | null;
          id?: string;
          jurisdiction_id?: string;
          notes?: string | null;
          period_end?: string;
          period_start?: string;
          status?: string;
          taxable_sales?: number;
          total_sales?: number;
          total_tax?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      transactions: {
        Row: {
          amount: number;
          company_id: string;
          created_at: string;
          created_by: string | null;
          currency: string;
          customer_email: string | null;
          customer_name: string | null;
          description: string | null;
          exemption_id: string | null;
          id: string;
          is_taxable: boolean;
          jurisdiction_id: string | null;
          product_category: string;
          status: string;
          tax_amount: number;
          total_amount: number | null;
          transaction_date: string;
          transaction_ref: string;
          updated_at: string;
        };
        Insert: {
          amount: number;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          currency?: string;
          customer_email?: string | null;
          customer_name?: string | null;
          description?: string | null;
          exemption_id?: string | null;
          id?: string;
          is_taxable?: boolean;
          jurisdiction_id?: string | null;
          product_category?: string;
          status?: string;
          tax_amount?: number;
          total_amount?: number | null;
          transaction_date?: string;
          transaction_ref: string;
          updated_at?: string;
        };
        Update: {
          amount?: number;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          currency?: string;
          customer_email?: string | null;
          customer_name?: string | null;
          description?: string | null;
          exemption_id?: string | null;
          id?: string;
          is_taxable?: boolean;
          jurisdiction_id?: string | null;
          product_category?: string;
          status?: string;
          tax_amount?: number;
          total_amount?: number | null;
          transaction_date?: string;
          transaction_ref?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
