import React from 'react';
import { Button } from '../../../components/ui/Button';
import { ArrowRight, BarChart2, GitPullRequest, Users } from 'lucide-react';

export const Hero: React.FC = () => {
    return (
        <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[1000px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 right-0 -z-10 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Live Development Insights
                </div>

                <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8">
                    Master Your Team's <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Development Pulse</span>
                </h1>

                <p className="max-w-2xl mx-auto text-xl text-zinc-600 dark:text-zinc-300 mb-10">
                    The all-in-one dashboard provided specifically for developers and project managers.
                    Track performance, analyze PRs, and visualizes codebase activity in real-time.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <Button size="lg" className="w-full sm:w-auto gap-2">
                        Start Monitoring <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                        View Live Demo
                    </Button>
                </div>

                {/* Dashboard Preview mockup */}
                <div className="relative mx-auto max-w-5xl">
                    <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl p-2 shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-blue-500/5 to-indigo-500/5 rounded-2xl pointer-events-none" />
                        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                    <div className="w-3 h-3 rounded-full bg-green-400" />
                                </div>
                            </div>
                            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Mock widgets */}
                                <div className="p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-sm font-medium text-zinc-500">Total PRs</h4>
                                        <GitPullRequest className="h-4 w-4 text-blue-500" />
                                    </div>
                                    <p className="text-2xl font-bold text-zinc-900 dark:text-white">1,248</p>
                                    <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                                        ▲ 12% this month
                                    </p>
                                </div>
                                <div className="p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-sm font-medium text-zinc-500">Active Contributors</h4>
                                        <Users className="h-4 w-4 text-indigo-500" />
                                    </div>
                                    <p className="text-2xl font-bold text-zinc-900 dark:text-white">34</p>
                                    <p className="text-xs text-zinc-500 mt-1">Across 8 repositories</p>
                                </div>
                                <div className="p-4 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-sm font-medium text-zinc-500">Commits</h4>
                                        <BarChart2 className="h-4 w-4 text-emerald-500" />
                                    </div>
                                    <p className="text-2xl font-bold text-zinc-900 dark:text-white">8,920</p>
                                    <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                                        ▲ 5% this week
                                    </p>
                                </div>
                                <div className="md:col-span-3 h-48 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 border-dashed flex items-center justify-center text-zinc-400">
                                    Detailed Analytics Graph Placeholder
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
