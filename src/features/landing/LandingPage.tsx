import React from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Hero } from './components/Hero';
import { FeaturesSection } from './components/FeaturesSection';

export const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white selection:bg-blue-100 dark:selection:bg-blue-900">
            <Navbar />
            <main>
                <Hero />
                <FeaturesSection />
            </main>
            <Footer />
        </div>
    );
};
