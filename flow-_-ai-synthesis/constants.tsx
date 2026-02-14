
import React from 'react';
import { Twitter, Linkedin, Youtube, Instagram, Mail, Layout, Zap, Share2, FileText, Smartphone, Globe } from 'lucide-react';
import { PlatformConfig } from './types';

export const PLATFORMS: PlatformConfig[] = [
  { id: 'twitter', label: 'Twitter Thread', icon: 'Twitter', color: 'text-[#1DA1F2]' },
  { id: 'linkedin', label: 'LinkedIn Post', icon: 'Linkedin', color: 'text-[#0A66C2]' },
  { id: 'youtube', label: 'YouTube Script', icon: 'Youtube', color: 'text-[#FF0000]' },
  { id: 'instagram', label: 'Instagram Caption', icon: 'Instagram', color: 'text-[#E4405F]' },
  { id: 'email', label: 'Email Newsletter', icon: 'Mail', color: 'text-[#34A853]' },
];

export const FEATURES = [
  {
    title: 'Fluid Transformation',
    description: 'Our physics-based engine adapts your content naturally to any platform context.',
    icon: <Zap className="w-6 h-6 text-[#4285F4]" />
  },
  {
    title: 'Platform Native Previews',
    description: 'Pixel-perfect mockups showing exactly how your content lands on user feeds.',
    icon: <Smartphone className="w-6 h-6 text-[#EA4335]" />
  },
  {
    title: 'Adaptive Voices',
    description: 'Gemini-powered tonal shifting that captures your brand essence flawlessly.',
    icon: <Layout className="w-6 h-6 text-[#34A853]" />
  },
  {
    title: 'Smart Context Extraction',
    description: 'Deep-learning extraction of hooks, core arguments, and viral takeaways.',
    icon: <FileText className="w-6 h-6 text-[#FBBC04]" />
  },
  {
    title: 'Magnetic Sharing',
    description: 'Optimized hooks designed to pull readers in and drive engagement metrics up.',
    icon: <Share2 className="w-6 h-6 text-[#4285F4]" />
  },
  {
    title: 'Global Optimization',
    description: 'Automatically adjusts hashtags and cultural context for a worldwide audience.',
    icon: <Globe className="w-6 h-6 text-[#EA4335]" />
  }
];

export const INITIAL_BLOG_POST = `The Art of Deep Work in a Distracted World

In today's hyper-connected environment, the ability to focus without distraction on a cognitively demanding task—what Cal Newport calls "Deep Work"—is becoming increasingly rare and valuable.

1. The Value Paradox: While the economy demands more complex problem-solving, our tools are designed to keep us in a state of shallow reactivity. Success belongs to those who can master the deep.

2. Ritualize Your Focus: Don't wait for inspiration. Create a strict routine. Whether it's a specific time of day or a designated "focus corner," rituals reduce the friction of starting.

3. Embrace Boredom: If you reach for your phone the moment you're bored, you're training your brain to reject focus. Practice being idle; it's the fertile soil for creativity.

4. Quit Social Media (or Use It Intentionally): These platforms are designed to fragment your attention. Use them as tools with specific goals, not as default states of existence.

5. Schedule Every Minute: It sounds rigid, but a plan provides freedom. When you know what you're doing, you don't waste energy deciding what to do next.

Deep work is a superpower. By reclaiming your attention, you're not just more productive—you're more human.`;
