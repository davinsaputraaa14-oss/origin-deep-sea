import React from 'react';
import ReactDOM from 'react-dom/client';
import '../css/app.css';
import Home from './Pages/Home';

const staticData = {
    navigation: {
        left: [
            { label: 'Our Mission', target: '#mission' },
            { label: 'Contribute', target: '#research' },
        ],
        right: [
            { label: 'Careers', target: '#pharmacy' },
            { label: 'Contact Us', target: '#contact' },
        ],
    },
    hero: {
        title: 'ORIGIN',
        subtitle: 'Deep Sea Bio-Medical Research',
        ctaText: 'EXPLORE',
        ctaTarget: '#mission',
    },
    mission: {
        eyebrow: 'Shallow Zone — 200m',
        headline: 'The ocean holds the blueprint for the next generation of medicine.',
        description: 'Exploring extreme marine ecosystems to isolate novel bioactive compounds for targeted therapeutics.',
    },
    carouselCards: [
        {
            id: 'lab',
            number: '01',
            title: 'Laboratory',
            description: 'High-throughput molecular screening and marine compound synthesis.',
            assetPath: '/images/origin/card-laboratory.png',
        },
        {
            id: 'exploration',
            number: '02',
            title: 'Exploration',
            description: 'Autonomous deep-sea submersibles mapping uncharted hydrothermal vents.',
            assetPath: '/images/origin/card-exploration.png',
        },
        {
            id: 'organisms',
            number: '03',
            title: 'Organisms',
            description: 'Cataloging extremophile microbes and bioluminescent marine species.',
            assetPath: '/images/origin/card-organisms.png',
        },
    ],
    pharmacy: {
        eyebrow: 'Abyssal Zone — 4,000m',
        title: 'Oceanic Pharmacy',
        description: 'Translating deep-sea biodiversity into clinically validated treatments.',
        primaryCta: 'EXPLORE COMPOUNDS',
        secondaryCta: 'RESEARCH PAPERS',
    },
};

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <Home {...staticData} />
    </React.StrictMode>
);
