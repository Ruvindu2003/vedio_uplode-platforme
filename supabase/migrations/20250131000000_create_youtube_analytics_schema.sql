/*
# YouTube Analytics Platform Database Schema
This migration creates the complete database structure for a YouTube analytics platform including user authentication, channel management, video analytics, and performance tracking.

## Query Description: 
This operation creates a comprehensive database schema for YouTube analytics. It establishes user profiles, channel tracking, video analytics, and performance metrics tables. All tables include proper relationships and security policies. This is a safe operation that only creates new structure without affecting existing data.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "Low"
- Requires-Backup: false
- Reversible: true

## Structure Details:
- profiles: User profile management with auth integration
- youtube_channels: Channel information and metadata
- videos: Individual video data and analytics
- analytics_snapshots: Historical performance data
- channel_analytics: Aggregated channel metrics
- api_usage: API call tracking and limits

## Security Implications:
- RLS Status: Enabled on all public tables
- Policy Changes: Yes - creating policies for user data access
- Auth Requirements: All tables reference auth.users for user isolation

## Performance Impact:
- Indexes: Added for efficient queries on channel_id, user_id, video_id
- Triggers: Added for automatic timestamp updates
- Estimated Impact: Minimal - creating new tables only
*/

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create user profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT,
    full_name TEXT,
    avatar_url TEXT,
    youtube_api_key TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create YouTube channels table
CREATE TABLE IF NOT EXISTS public.youtube_channels (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    channel_id TEXT UNIQUE NOT NULL,
    channel_title TEXT NOT NULL,
    channel_description TEXT,
    thumbnail_url TEXT,
    subscriber_count BIGINT DEFAULT 0,
    video_count INTEGER DEFAULT 0,
    view_count BIGINT DEFAULT 0,
    published_at TIMESTAMP WITH TIME ZONE,
    country TEXT,
    custom_url TEXT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create videos table
CREATE TABLE IF NOT EXISTS public.videos (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    channel_id UUID REFERENCES public.youtube_channels(id) ON DELETE CASCADE NOT NULL,
    video_id TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    duration TEXT,
    view_count BIGINT DEFAULT 0,
    like_count INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    category_id TEXT,
    tags TEXT[],
    language TEXT,
    privacy_status TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create analytics snapshots table
CREATE TABLE IF NOT EXISTS public.analytics_snapshots (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    video_id UUID REFERENCES public.videos(id) ON DELETE CASCADE NOT NULL,
    snapshot_date DATE NOT NULL,
    views BIGINT DEFAULT 0,
    likes INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    watch_time_minutes BIGINT DEFAULT 0,
    average_view_duration DECIMAL DEFAULT 0,
    click_through_rate DECIMAL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(video_id, snapshot_date)
);

-- Create channel analytics table
CREATE TABLE IF NOT EXISTS public.channel_analytics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    channel_id UUID REFERENCES public.youtube_channels(id) ON DELETE CASCADE NOT NULL,
    analytics_date DATE NOT NULL,
    total_views BIGINT DEFAULT 0,
    total_watch_time_minutes BIGINT DEFAULT 0,
    subscriber_gained INTEGER DEFAULT 0,
    subscriber_lost INTEGER DEFAULT 0,
    revenue DECIMAL DEFAULT 0,
    estimated_revenue DECIMAL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(channel_id, analytics_date)
);

-- Create API usage tracking table
CREATE TABLE IF NOT EXISTS public.api_usage (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    endpoint TEXT NOT NULL,
    requests_made INTEGER DEFAULT 1,
    usage_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, endpoint, usage_date)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_youtube_channels_user_id ON public.youtube_channels(user_id);
CREATE INDEX IF NOT EXISTS idx_videos_channel_id ON public.videos(channel_id);
CREATE INDEX IF NOT EXISTS idx_videos_published_at ON public.videos(published_at);
CREATE INDEX IF NOT EXISTS idx_analytics_snapshots_video_id ON public.analytics_snapshots(video_id);
CREATE INDEX IF NOT EXISTS idx_analytics_snapshots_date ON public.analytics_snapshots(snapshot_date);
CREATE INDEX IF NOT EXISTS idx_channel_analytics_channel_id ON public.channel_analytics(channel_id);
CREATE INDEX IF NOT EXISTS idx_channel_analytics_date ON public.channel_analytics(analytics_date);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.youtube_channels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.channel_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_usage ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies for youtube_channels
CREATE POLICY "Users can view own channels" ON public.youtube_channels
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert own channels" ON public.youtube_channels
    FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own channels" ON public.youtube_channels
    FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete own channels" ON public.youtube_channels
    FOR DELETE USING (user_id = auth.uid());

-- RLS Policies for videos
CREATE POLICY "Users can view videos from own channels" ON public.videos
    FOR SELECT USING (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert videos to own channels" ON public.videos
    FOR INSERT WITH CHECK (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Users can update videos from own channels" ON public.videos
    FOR UPDATE USING (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Users can delete videos from own channels" ON public.videos
    FOR DELETE USING (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

-- RLS Policies for analytics_snapshots
CREATE POLICY "Users can view analytics from own videos" ON public.analytics_snapshots
    FOR SELECT USING (
        video_id IN (
            SELECT v.id FROM public.videos v
            JOIN public.youtube_channels c ON v.channel_id = c.id
            WHERE c.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert analytics for own videos" ON public.analytics_snapshots
    FOR INSERT WITH CHECK (
        video_id IN (
            SELECT v.id FROM public.videos v
            JOIN public.youtube_channels c ON v.channel_id = c.id
            WHERE c.user_id = auth.uid()
        )
    );

-- RLS Policies for channel_analytics
CREATE POLICY "Users can view own channel analytics" ON public.channel_analytics
    FOR SELECT USING (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own channel analytics" ON public.channel_analytics
    FOR INSERT WITH CHECK (
        channel_id IN (
            SELECT id FROM public.youtube_channels WHERE user_id = auth.uid()
        )
    );

-- RLS Policies for api_usage
CREATE POLICY "Users can view own API usage" ON public.api_usage
    FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert own API usage" ON public.api_usage
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Function to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_youtube_channels_updated_at
    BEFORE UPDATE ON public.youtube_channels
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_videos_updated_at
    BEFORE UPDATE ON public.videos
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
