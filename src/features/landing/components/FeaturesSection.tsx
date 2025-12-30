import React from 'react';
import { Calendar, GitCommit, Users, Layout, Zap, Shield } from 'lucide-react';

const features = [
    {
        icon: <Users className="h-6 w-6 text-blue-500" />,
        title: "Individual Performance Tracking",
        description: "Deep dive into individual contributor metrics based on day, week, month, and year to identify top performers and areas for support."
    },
    {
        icon: <GitCommit className="h-6 w-6 text-indigo-500" />,
        title: "Team Velocity & PR Metrics",
        description: "Analyze team output with detailed stats on PRs merged, reviewed, and cycle times to optimize your development workflow."
    },
    {
        icon: <Layout className="h-6 w-6 text-emerald-500" />,
        title: "Centralized Dashboard",
        description: "Select specific organizations or project repositories to visualize data and graphs in a unified, customizable view."
    },
    {
        icon: <Calendar className="h-6 w-6 text-orange-500" />,
        title: "Temporal Analysis",
        description: "View historical data broken down by custom timeframes to understand long-term trends and seasonality in development."
    },
    {
        icon: <Zap className="h-6 w-6 text-yellow-500" />,
        title: "Real-time Updates",
        description: "Get instant insights as code is pushed, reviewed, and merged, keeping you in sync with your team's live activity."
    },
    {
        icon: <Shield className="h-6 w-6 text-purple-500" />,
        title: "Secure & Private",
        description: "Your code and data remain secure with enterprise-grade encryption and strict access controls tailored to your organization."
    }
];

export const FeaturesSection: React.FC = () => {
    return (
        <section className="py-24 bg-zinc-50 dark:bg-zinc-950/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                        Everything you need to <span className="text-blue-600">optimize</span> your workflow
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        DevPulse gives you the visibility you need to manage larger teams and multiple repositories without losing track of the details.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="group p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-12 w-12 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
