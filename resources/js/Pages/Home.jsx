import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import Hero from '../Components/Hero';
import MissionSection from '../Components/MissionSection';
import CardCarousel from '../Components/CardCarousel';
import OceanicPharmacy from '../Components/OceanicPharmacy';

export default function Home({ navigation, hero, mission, carouselCards, pharmacy }) {
    return (
        <>
            <Head>
                <title>ORIGIN – Deep Sea Bio-Medical Research</title>
                <meta
                    name="description"
                    content="The exploration of the ocean depths will benefit humankind. Starting with micro-organisms and their application in Bio-Medical research."
                />
            </Head>

            <AppLayout navigation={navigation}>
                {({ scrollTo }) => (
                    <>
                        {/* Section 1: Permukaan Laut */}
                        <Hero data={hero} onExplore={scrollTo} />

                        {/* Section 2: Zona Air Dangkal */}
                        <MissionSection data={mission} onNavigate={scrollTo} />

                        {/* Section 3: Laut Dalam (Carousel 3 Kartu) */}
                        <CardCarousel cards={carouselCards} />

                        {/* Section 4: Dasar Laut */}
                        <OceanicPharmacy data={pharmacy} />
                    </>
                )}
            </AppLayout>
        </>
    );
}