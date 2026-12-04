export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      blog_categories: {
        Row: {
          active: boolean
          created_at: string
          id: string
          name: string
          name_en: string
          name_es: string
          slug: string
          slug_en: string
          slug_es: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          name: string
          name_en?: string
          name_es?: string
          slug: string
          slug_en?: string
          slug_es?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          name?: string
          name_en?: string
          name_es?: string
          slug?: string
          slug_en?: string
          slug_es?: string
        }
        Relationships: []
      }
      blog_media: {
        Row: {
          alt: string
          created_at: string
          id: string
          path: string
        }
        ComputedFields: never
        Insert: {
          alt?: string
          created_at?: string
          id?: string
          path: string
        }
        Update: {
          alt?: string
          created_at?: string
          id?: string
          path?: string
        }
        Relationships: []
      }
      blog_post_categories: {
        Row: {
          category_id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          post_id: string
        }
        Update: {
          category_id?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_post_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "blog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_post_categories_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author: string
          canonical_url: string
          category_ids: string[]
          content: string
          cover_alt: string
          cover_path: string | null
          created_at: string
          excerpt: string
          id: string
          locale: string
          meta_description: string
          meta_title: string
          modified_at: string
          original_published_at: string | null
          published_at: string | null
          published_snapshot: Json | null
          scheduled_at: string | null
          show_author: boolean
          show_updated: boolean
          slug: string
          status: string
          title: string
          translation_group: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string
          canonical_url?: string
          category_ids?: string[]
          content?: string
          cover_alt?: string
          cover_path?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          locale?: string
          meta_description?: string
          meta_title?: string
          modified_at?: string
          original_published_at?: string | null
          published_at?: string | null
          published_snapshot?: Json | null
          scheduled_at?: string | null
          show_author?: boolean
          show_updated?: boolean
          slug: string
          status?: string
          title?: string
          translation_group?: string
          updated_at?: string | null
        }
        Update: {
          author?: string
          canonical_url?: string
          category_ids?: string[]
          content?: string
          cover_alt?: string
          cover_path?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          locale?: string
          meta_description?: string
          meta_title?: string
          modified_at?: string
          original_published_at?: string | null
          published_at?: string | null
          published_snapshot?: Json | null
          scheduled_at?: string | null
          show_author?: boolean
          show_updated?: boolean
          slug?: string
          status?: string
          title?: string
          translation_group?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_redirects: {
        Row: {
          locale: string
          old_slug: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          locale: string
          old_slug: string
          post_id: string
        }
        Update: {
          locale?: string
          old_slug?: string
          post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_redirects_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_revisions: {
        Row: {
          created_at: string
          id: string
          post_id: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          snapshot: NonNullable<Json>
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "blog_revisions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_path: string | null
          display_name: string
          id: string
          preferences: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          avatar_path?: string | null
          display_name?: string
          id: string
          preferences?: NonNullable<Json>
        }
        Update: {
          avatar_path?: string | null
          display_name?: string
          id?: string
          preferences?: NonNullable<Json>
        }
        Relationships: []
      }
      site_texts: {
        Row: {
          locale: string
          path: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          locale: string
          path: string
          updated_at?: string
          value: string
        }
        Update: {
          locale?: string
          path?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          permissions: string[]
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          permissions?: string[]
          role?: string
          user_id: string
        }
        Update: {
          permissions?: string[]
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cms_apply_translation: {
        Args: {
          p_content: string
          p_cover_alt: string
          p_excerpt: string
          p_locale: string
          p_meta_description: string
          p_meta_title: string
          p_slug: string
          p_source_id: string
          p_title: string
        }
        Returns: string
      }
      cms_can: { Args: { p_area: string }; Returns: boolean }
      cms_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      cms_is_member: { Args: Record<PropertyKey, never>; Returns: boolean }
      cms_public_media: { Args: { p_path: string }; Returns: boolean }
      cms_public_posts: { Args: { p_locale?: string }; Returns: Json[] }
      cms_public_redirect: {
        Args: { p_locale: string; p_slug: string }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
