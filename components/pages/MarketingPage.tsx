import React from 'react';
import { ComposerCard } from '../ComposerCard';
import { ContentScheduler } from '../ContentScheduler';
import type { ScheduledPost, ComposerCardData } from '../../types';
import { MARKETING_PROMPTS } from '../../constants';
import { InstagramIcon, TikTokIcon, TwitterIcon, FacebookIcon, YouTubeIcon } from '../Icons';

// Create a mapping from title to icon component REFERENCE
const platformIconComponents: Record<ComposerCardData['title'], React.ElementType> = {
    Instagram: InstagramIcon,
    TikTok: TikTokIcon,
    'X (Twitter)': TwitterIcon,
    Facebook: FacebookIcon,
    YouTube: YouTubeIcon,
};

interface MarketingPageProps {
    marketingCards: ComposerCardData[];
    onSchedulePost: (platform: ComposerCardData['title'], content: string) => void;
    scheduledPosts: ScheduledPost[];
}

const MarketingPage: React.FC<MarketingPageProps> = (props) => {
    return (
        <div>
            <h1 className="font-teko text-5xl mb-4">Pusat Pemasaran & Hype</h1>
            <p className="text-gray-400 mb-8">Jana kandungan media sosial dengan AI, jadualkan siaran, dan urus kalendar kandungan anda.</p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {props.marketingCards.map(card => (
                    <ComposerCard
                        key={card.id}
                        data={card}
                        IconComponent={platformIconComponents[card.title]}
                        onSchedule={(content) => props.onSchedulePost(card.title, content)}
                        promptGenerator={MARKETING_PROMPTS[card.id]}
                    />
                ))}
            </div>
            <div className="mt-12">
                <h3 className="font-teko text-4xl mb-4 text-gray-200">Penjadual Kandungan & Auto-Publishing</h3>
                <ContentScheduler posts={props.scheduledPosts} />
            </div>
        </div>
    );
};

export default MarketingPage;