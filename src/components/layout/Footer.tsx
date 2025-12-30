import React from 'react';
import { Activity, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Activity className="h-6 w-6 text-blue-600" />
                            <span className="text-xl font-bold text-zinc-900 dark:text-white">DevPulse</span>
                        </div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Empowering development teams with actionable insights and performance metrics.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Product</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Features</a></li>
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Pricing</a></li>
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Integrations</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">About</a></li>
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Blog</a></li>
                            <li><a href="#" className="text-sm text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400">Careers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        © {new Date().getFullYear()} DevPulse. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};
