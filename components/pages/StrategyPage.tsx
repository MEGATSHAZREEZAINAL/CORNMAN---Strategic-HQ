import React from 'react';
import { Section } from '../Section';
import { GeneratorCard } from '../GeneratorCard';
import { GroundedGeneratorCard } from '../GroundedGeneratorCard';
import { ImageGeneratorCard } from '../ImageGeneratorCard';
import { VideoGeneratorCard } from '../VideoGeneratorCard';
import { TrainingSimulator } from '../TrainingSimulator';
import { BusinessPlanBuilder } from '../BusinessPlanBuilder';
import { Roadmap } from '../Roadmap';
import type { IdeaCardData, GeneratorCardData, GroundedGeneratorCardData, RoadmapPhase } from '../../types';

interface StrategyPageProps {
    productCards: IdeaCardData[];
    growthCards: IdeaCardData[];
    bizOpsCards: GeneratorCardData[];
    onAddProject: (title: string) => void;
    roadmapData: RoadmapPhase[];
}

const StrategyPage: React.FC<StrategyPageProps> = (props) => {
    return (
        <div>
             <h1 className="font-teko text-5xl mb-4">Pusat Strategi & Inovasi</h1>
            <p className="text-gray-400 mb-8">Gunakan suite AI untuk menjana idea, merangka pelan perniagaan, berlatih simulasi, dan merancang masa depan empayar anda.</p>

            <Section title="C.R.E.W. (Command, Research, Execution, Win)">
                <div>
                    <h3 className="font-teko text-3xl mb-4 text-gray-400">SUITE PENJANAAN IDEA</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        {props.productCards.map(card => {
                            switch (card.type) {
                                case 'image':
                                    return <ImageGeneratorCard key={card.id} {...card} />;
                                case 'video':
                                    return <VideoGeneratorCard key={card.id} {...card} />;
                                default:
                                    return <GeneratorCard key={card.id} data={card as GeneratorCardData} onSaveAsProject={props.onAddProject} />;
                            }
                        })}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        {props.growthCards.map(card => {
                            if (card.type === 'grounded_generator') {
                                return <GroundedGeneratorCard key={card.id} data={card as GroundedGeneratorCardData} onSaveAsProject={props.onAddProject} />
                            }
                            return <GeneratorCard key={card.id} data={card as GeneratorCardData} onSaveAsProject={props.onAddProject} />
                        })}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                        {props.bizOpsCards.map(card => (
                            <GeneratorCard key={card.id} data={card as GeneratorCardData} onSaveAsProject={props.onAddProject} />
                        ))}
                    </div>
                </div>

                <div className="mt-12 mb-12">
                    <TrainingSimulator />
                </div>
            </Section>

            <Section title="EMPIRE ROADMAP">
                <BusinessPlanBuilder />
                <div className="mt-8">
                    <Roadmap data={props.roadmapData} />
                </div>
            </Section>
        </div>
    );
};

export default StrategyPage;
