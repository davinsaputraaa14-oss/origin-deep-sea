<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'navigation' => [
                'left' => [
                    ['label' => 'Our Mission_', 'target' => '#mission'],
                    ['label' => 'Contribute_', 'target' => '#research'],
                ],
                'right' => [
                    ['label' => 'Careers_', 'target' => '#pharmacy'],
                    ['label' => 'Contact Us_', 'target' => '#pharmacy'],
                ],
            ],
            'hero' => [
                'title' => 'ORIGIN',
                'subtitle' => 'Deep Sea Bio-Medical Research',
                'ctaText' => 'EXPLORE',
                'ctaTarget' => '#mission',
            ],
            'mission' => [
                'prefix' => 'The exploration of the ocean depths will benefit humankind. Our story is a voyage of discovery, starting with ',
                'highlight' => 'micro-organisms',
                'suffix' => ' and their application in Bio-Medical research.',
                'moreLabel' => 'MORE ››',
                'moreTarget' => '#research',
            ],
            'carouselCards' => [
                [
                    'id' => '01',
                    'slug' => 'laboratory',
                    'title' => 'Laboratory',
                    'description' => 'Advanced marine biochemistry facilities isolating luminescent compounds and bio-active peptides under simulated abyssal pressure.',
                    'ctaText' => 'Learn More',
                    'illustrationType' => 'laboratory',
                    'assetPath' => '/images/origin/card-laboratory.png',
                ],
                [
                    'id' => '02',
                    'slug' => 'exploration',
                    'title' => 'Exploration',
                    'description' => 'Many useful fluorescent proteins have been found in species that live in the sun-drenched tropical coral reefs. But much less is known about species living in the darkness of the deep sea.',
                    'ctaText' => 'Learn More',
                    'illustrationType' => 'exploration',
                    'assetPath' => '/images/origin/card-exploration.png',
                ],
                [
                    'id' => '03',
                    'slug' => 'organisms',
                    'title' => 'Organisms',
                    'description' => 'Many useful fluorescent proteins have been found in species that live in the sun-drenched tropical coral reefs. But much less is known about species living in the darkness of the deep sea.',
                    'ctaText' => 'Learn More',
                    'illustrationType' => 'organisms',
                    'assetPath' => '/images/origin/card-organisms.png',
                ],
            ],
            'pharmacy' => [
                'title' => 'Oceanic Pharmacy',
                'description' => 'Many marine organisms such as sea anemones and corals produce fluorescent proteins, which come in a variety of dazzling hues. Fluorescent proteins have revolutionized biomedical research by enabling the imaging of processes within living cells and tissues. The impact of this technology is so high that the 2008 Nobel Prize in Chemistry was most recently awarded to scientists that discovered and developed the first green fluorescent protein that was applied as cellular marker',
                'primaryCta' => 'Learn More',
                'secondaryCta' => 'Research Papers',
            ],
        ]);
    }
}