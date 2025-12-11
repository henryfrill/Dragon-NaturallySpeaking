import { SiteContent } from './types';

export const PHONE_RAW = "15103701986";
export const PHONE_DISPLAY = "+1 (510)-370-1986";
export const DISCLAIMER_TEXT = "We are an independent support provider and NOT affiliated with Dragon, Nuance, or Microsoft.";

export const PATHS = {
  HOME: "/",
  ABOUT: "/about-dragon-support-15103701986",
  SERVICES: "/dragon-services-support-15103701986",
  CONTACT: "/contact-dragon-support-15103701986",
  BLOG: "/blog-dragon-support-15103701986",
  ADMIN: "/admin-dashboard-15103701986"
};

export const INITIAL_CONTENT: SiteContent = {
  phone: PHONE_RAW,
  phoneDisplay: PHONE_DISPLAY,
  disclaimer: DISCLAIMER_TEXT,
  services: [
    {
      id: '1',
      title: 'Open Dragon on this computer',
      description: 'Issues launching the application or startup errors.'
    },
    {
      id: '2',
      title: 'Reinstall Dragon NaturallySpeaking 15',
      description: 'Complete removal and fresh installation guidance to fix corrupted files.'
    },
    {
      id: '3',
      title: 'Dragon troubleshooting',
      description: 'General diagnostics for performance lag, freezing, or crashing.'
    },
    {
      id: '4',
      title: 'Dragon not working',
      description: 'Comprehensive fixes for when the engine simply refuses to dictate.'
    },
    {
      id: '5',
      title: 'Dragon NaturallySpeaking stopped working',
      description: 'Solutions for sudden crashes or "Stopped Working" error dialogs.'
    },
    {
      id: '6',
      title: 'Dragon 15.6 not working Windows 11',
      description: 'Compatibility patches and settings for the latest Windows OS.'
    },
    {
      id: '7',
      title: 'Dragon not working in Outlook',
      description: 'Fixing add-in conflicts and dictation issues specifically in Microsoft Outlook.'
    },
    {
      id: '8',
      title: 'Why is Dragon not working?',
      description: 'Root cause analysis for microphone issues, profile corruption, and more.'
    }
  ],
  blogPosts: [
    {
      id: '1',
      slug: 'dragon-not-working-windows11-fix-15103701986',
      title: 'Dragon Not Working in Windows 11? Here is the Fix',
      excerpt: 'Windows 11 introduces new security features that can conflict with Dragon. Learn how to configure your system.',
      content: 'Detailed guide about UAC settings, compatibility mode, and microphone privacy settings in Windows 11...',
      date: '2023-10-15'
    },
    {
      id: '2',
      slug: 'dragon-stopped-working-troubleshoot-15103701986',
      title: 'Dragon NaturallySpeaking Stopped Working - Troubleshooting Guide',
      excerpt: 'When Dragon crashes unexpectedly, it is usually a profile issue or a C++ runtime error. Here are the steps to resolve it.',
      content: 'Step 1: Repair the installation. Step 2: Create a new user profile. Step 3: Check event viewer logs...',
      date: '2023-10-22'
    }
  ]
};
