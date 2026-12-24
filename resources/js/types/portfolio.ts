export type AccentColor = 'cyan' | 'violet' | 'emerald' | 'amber';

export interface Project {
    id: number;
    title: string;
    slug: string;
    category: 'Web Full-Stack' | '3D & Visual' | 'System/Automation';
    summary: string;
    description: string;
    problem_statement?: string | null;
    analysis?: string | null;
    development_process?: string | null;
    solution?: string | null;
    pros?: string[] | null;
    cons?: string[] | null;
    impact?: string[] | null;
    tech_stack: string[];
    highlights: string[];
    role: string | null;
    year: string;
    project_date?: string | null;
    project_year?: string | null;
    duration?: string | null;
    repo_url: string | null;
    demo_url: string | null;
    pdf_export_url?: string;
    accent_color: AccentColor;
    is_featured: boolean;
    sort_order: number;
    created_at?: string;
    updated_at?: string;
}

export interface Experience {
    id: number;
    title: string;
    organization: string;
    location: string | null;
    category: 'Kerja' | 'Pendidikan' | 'Proyek Mandiri';
    period: string;
    description: string;
    highlights: string[];
    tags: string[];
    accent_color: AccentColor;
    is_featured: boolean;
    sort_order: number;
}

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    source: string;
    is_read: boolean;
    ip_address?: string | null;
    created_at: string;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface AdminMfaStatus {
    mfa_mode: '2fa' | '3fa';
    totp_enabled: boolean;
    is_default_pin: boolean;
    recovery_codes_count: number;
    pending_totp: {
        secret: string;
        qr_svg: string;
    } | null;
    fresh_recovery_codes: string[] | null;
}

export interface ProfileInfo {
    avatar_url: string | null;
    avatar_source: 'upload' | 'static' | 'initials';
}

export interface OwnerInfo {
    name: string;
    brand: string;
    email: string;
    github: string;
    github_handle: string;
    instagram: string;
    instagram_handle: string;
    tiktok: string;
    tiktok_handle: string;
    whatsapp: string;
    location: string;
    university: string;
    major: string;
}

export interface SharedPageProps {
    auth: {
        user: AuthUser | null;
    };
    profile: ProfileInfo;
    flash: {
        success: string | null;
        error: string | null;
    };
    routePath: string;
    owner: OwnerInfo;
    [key: string]: unknown;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    source?: 'gemini' | 'fallback';
}

export interface ToastItem {
    id: string;
    message: string;
    type: 'success' | 'info' | 'error';
}
