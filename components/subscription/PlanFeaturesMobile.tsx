// import React, { useState } from 'react';
// import { ChevronDown, Check, X } from 'lucide-react';
// import * as Collapsible from '@radix-ui/react-collapsible';
// import Faq from './faq';

// // ==============================
// // TYPE DEFINITIONS
// // ==============================

// // Interface for a single feature row, e.g., "Monthly credits included: 10,000"
// interface Feature {
//   name: string;
//   value: string;
//   isAvailable?: boolean;
// }

// // Interface for a collapsible section, e.g., "Credits" or "Text to Speech"
// interface PlanSection {
//   title: string;
//   features: Feature[];
// }

// // Interface for a complete mobile plan
// interface Plan {
//   planName: string;
//   status: string;
//   price: string;
//   priceDescription: string;
//   pricePeriod: string;
//   sections: PlanSection[];
// }


// // ==============================
// // DATA
// // ==============================

// // The data structure now conforms to our new types
// const allPlans: Plan[] = [
//   {
//     planName: "Free",
//     status: "Current plan",
//     price: "$0",
//     priceDescription: "for individuals who want to try out the most advanced AI audio",
//     pricePeriod: "/forever",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "10,000" },
//           { name: "Additional credits cost", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "10,000 credits (~10 min)" },
//           { name: "Additional characters (highest quality)", value: "Unavailable", isAvailable: false },
//           { name: "Turbo/Flash models", value: "20,000 credits (~20 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "10 min" },
//           { name: "Additional characters (turbo/flash)", value: "Unavailable", isAvailable: false },
//           { name: "Concurrency limit", value: "2" },
//           { name: "Priority", value: "3" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "3 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Unavailable", isAvailable: false },
//           { name: "Professional voice cloning", value: "Unavailable", isAvailable: false },
//           { name: "Number of Professional Voice Clones", value: "0 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "3" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "12 minutes" },
//           { name: "Price per hour included", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "2 hours 30 minutes" },
//           { name: "Price per hour included", value: "Unavailable", isAvailable: false },
//           { name: "Price per additional hour", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "15 min" },
//           { name: "Extra minutes cost", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Unavailable", isAvailable: false },
//           { name: "Maximum number of projects", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "5" },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "250" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "10 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Unavailable", isAvailable: false },
//           { name: "No attribution requirement", value: "Unavailable", isAvailable: false },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Starter",
//     status: "",
//     price: "$5",
//     priceDescription: "for hobbyists creating projects with AI audio",
//     pricePeriod: "/month",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "30,000" },
//           { name: "Additional credits cost", value: "$0.5 per 10,000" , isAvailable: true},
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "30,000 credits (~30 min)" },
//           { name: "Additional characters (highest quality)", value: "$0.5 per 10,000", isAvailable: true },
//           { name: "Turbo/Flash models", value: "60,000 credits (~60 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "30 min" },
//           { name: "Additional characters (turbo/flash)", value: "Unavailable", isAvailable: false },
//           { name: "Concurrency limit", value: "2" },
//           { name: "Priority", value: "2" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "5 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "Unavailable", isAvailable: false },
//           { name: "Number of Professional Voice Clones", value: "0 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "10" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "30 minutes" },
//           { name: "Price per hour included", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "5 hours" },
//           { name: "Price per hour included", value: "Unavailable", isAvailable: false },
//           { name: "Price per additional hour", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "30 min" },
//           { name: "Extra minutes cost", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "1" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "15" },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "500" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "30 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Unavailable", isAvailable: false },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Creator",
//     status: "",
//     price: "$10",
//     priceDescription: "for content creators and small teams",
//     pricePeriod: "/month",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "50,000" },
//           { name: "Additional credits cost", value: "$1 per 10,000", isAvailable: true },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "50,000 credits (~50 min)" },
//           { name: "Additional characters (highest quality)", value: "$1 per 10,000", isAvailable: true },
//           { name: "Turbo/Flash models", value: "100,000 credits (~100 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "50 min" },
//           { name: "Additional characters (turbo/flash)", value: "$0.5 per 10,000", isAvailable: true },
//           { name: "Concurrency limit", value: "5" },
//           { name: "Priority", value: "1" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "10 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "1", isAvailable: true },
//           { name: "Number of Professional Voice Clones", value: "1 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "20" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "1 hour" },
//           { name: "Price per hour included", value: "$5", isAvailable: true },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "10 hours" },
//           { name: "Price per hour included", value: "$1", isAvailable: true },
//           { name: "Price per additional hour", value: "$0.8", isAvailable: true },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "60 min" },
//           { name: "Extra minutes cost", value: "$0.5 per min", isAvailable: true },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "5" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "30" },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
//           { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "1000" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "60 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Available", isAvailable: true },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Pro",
//     status: "",
//     price: "$20",
//     priceDescription: "for professionals needing more power",
//     pricePeriod: "/month",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "100,000" },
//           { name: "Additional credits cost", value: "$0.8 per 10,000", isAvailable: true },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "100,000 credits (~100 min)" },
//           { name: "Additional characters (highest quality)", value: "$0.8 per 10,000", isAvailable: true },
//           { name: "Turbo/Flash models", value: "200,000 credits (~200 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "100 min" },
//           { name: "Additional characters (turbo/flash)", value: "$0.4 per 10,000", isAvailable: true },
//           { name: "Concurrency limit", value: "10" },
//           { name: "Priority", value: "0" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "20 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "3", isAvailable: true },
//           { name: "Number of Professional Voice Clones", value: "3 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "50" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "2 hours" },
//           { name: "Price per hour included", value: "$4", isAvailable: true },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "20 hours" },
//           { name: "Price per hour included", value: "$0.8", isAvailable: true },
//           { name: "Price per additional hour", value: "$0.6", isAvailable: true },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "120 min" },
//           { name: "Extra minutes cost", value: "$0.4 per min", isAvailable: true },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "10" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "60" },
//           { name: "Minutes of video (without watermark)", value: "30", isAvailable: true },
//           { name: "Dubbing Studio", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "60", isAvailable: true },
//           { name: "Minutes of video (without watermark)", value: "30", isAvailable: true },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "2000" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "120 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Available", isAvailable: true },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Scale",
//     status: "",
//     price: "$50",
//     priceDescription: "for scaling teams and businesses",
//     pricePeriod: "/month",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "500,000" },
//           { name: "Additional credits cost", value: "$0.5 per 10,000", isAvailable: true },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "500,000 credits (~500 min)" },
//           { name: "Additional characters (highest quality)", value: "$0.5 per 10,000", isAvailable: true },
//           { name: "Turbo/Flash models", value: "1,000,000 credits (~1000 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "500 min" },
//           { name: "Additional characters (turbo/flash)", value: "$0.25 per 10,000", isAvailable: true },
//           { name: "Concurrency limit", value: "20" },
//           { name: "Priority", value: "0" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "50 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "5", isAvailable: true },
//           { name: "Number of Professional Voice Clones", value: "5 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "100" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "5 hours" },
//           { name: "Price per hour included", value: "$3", isAvailable: true },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "50 hours" },
//           { name: "Price per hour included", value: "$0.6", isAvailable: true },
//           { name: "Price per additional hour", value: "$0.4", isAvailable: true },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "300 min" },
//           { name: "Extra minutes cost", value: "$0.25 per min", isAvailable: true },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "25" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "120" },
//           { name: "Minutes of video (without watermark)", value: "60", isAvailable: true },
//           { name: "Dubbing Studio", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "120", isAvailable: true },
//           { name: "Minutes of video (without watermark)", value: "60", isAvailable: true },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "5000" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "300 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Available", isAvailable: true },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Business",
//     status: "",
//     price: "$100",
//     priceDescription: "for large businesses with high demands",
//     pricePeriod: "/month",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "1,000,000" },
//           { name: "Additional credits cost", value: "$0.3 per 10,000", isAvailable: true },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "1,000,000 credits (~1000 min)" },
//           { name: "Additional characters (highest quality)", value: "$0.3 per 10,000", isAvailable: true },
//           { name: "Turbo/Flash models", value: "2,000,000 credits (~2000 min)" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "1000 min" },
//           { name: "Additional characters (turbo/flash)", value: "$0.15 per 10,000", isAvailable: true },
//           { name: "Concurrency limit", value: "40" },
//           { name: "Priority", value: "0" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "100 voices" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "10", isAvailable: true },
//           { name: "Number of Professional Voice Clones", value: "10 PVCs" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "200" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "10 hours" },
//           { name: "Price per hour included", value: "$2", isAvailable: true },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "100 hours" },
//           { name: "Price per hour included", value: "$0.4", isAvailable: true },
//           { name: "Price per additional hour", value: "$0.2", isAvailable: true },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "600 min" },
//           { name: "Extra minutes cost", value: "$0.15 per min", isAvailable: true },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "50" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "240" },
//           { name: "Minutes of video (without watermark)", value: "120", isAvailable: true },
//           { name: "Dubbing Studio", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "240", isAvailable: true },
//           { name: "Minutes of video (without watermark)", value: "120", isAvailable: true },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "10000" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "600 min" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Available", isAvailable: true },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
//   {
//     planName: "Enterprise",
//     status: "",
//     price: "Custom",
//     priceDescription: "for custom solutions and dedicated support",
//     pricePeriod: "",
//     sections: [
//       {
//         title: "Credits",
//         features: [
//           { name: "Monthly credits included", value: "Custom" },
//           { name: "Additional credits cost", value: "Custom" },
//         ],
//       },
//       {
//         title: "Text to Speech",
//         features: [
//           { name: "Highest quality models", value: "Custom" },
//           { name: "Additional characters (highest quality)", value: "Custom" },
//           { name: "Turbo/Flash models", value: "Custom" },
//         ],
//       },
//       {
//         title: "Speech to Speech",
//         features: [
//           { name: "Minutes of speech to speech", value: "Custom" },
//           { name: "Additional characters (turbo/flash)", value: "Custom" },
//           { name: "Concurrency limit", value: "Custom" },
//           { name: "Priority", value: "0" },
//         ],
//       },
//       {
//         title: "Voices",
//         features: [
//           { name: "Custom voices", value: "Custom" },
//           { name: "Synthetic voice design", value: "Available", isAvailable: true },
//           { name: "Instant voice cloning", value: "Available", isAvailable: true },
//           { name: "Professional voice cloning", value: "Custom", isAvailable: true },
//           { name: "Number of Professional Voice Clones", value: "Custom" },
//         ],
//       },
//       {
//         title: "Studio",
//         features: [
//           { name: "Access to Studio", value: "Available", isAvailable: true },
//           { name: "Maximum number of Studio projects", value: "Custom" },
//         ],
//       },
//       {
//         title: "Speech to text UI",
//         features: [
//           { name: "Speech to text UI access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "Custom" },
//           { name: "Price per hour included", value: "Custom", isAvailable: true },
//         ],
//       },
//       {
//         title: "Speech to text API",
//         features: [
//           { name: "Speech to text API access", value: "Available", isAvailable: true },
//           { name: "Hours included", value: "Custom" },
//           { name: "Price per hour included", value: "Custom", isAvailable: true },
//           { name: "Price per additional hour", value: "Custom", isAvailable: true },
//         ],
//       },
//       {
//         title: "Conversation AI",
//         features: [
//           { name: "Access to Conversation AI", value: "Available", isAvailable: true },
//           { name: "Minutes of Conversational AI", value: "Custom" },
//           { name: "Extra minutes cost", value: "Custom", isAvailable: true },
//         ],
//       },
//       {
//         title: "Audio Native",
//         features: [
//           { name: "Access to Audio Native", value: "Available", isAvailable: true },
//           { name: "Maximum number of projects", value: "Custom" },
//         ],
//       },
//       {
//         title: "Dubbing Studio",
//         features: [
//           { name: "Automatic dubbing", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "Custom" },
//           { name: "Minutes of video (without watermark)", value: "Custom", isAvailable: true },
//           { name: "Dubbing Studio", value: "Available", isAvailable: true },
//           { name: "Minutes of video (with watermark)", value: "Custom", isAvailable: true },
//           { name: "Minutes of video (without watermark)", value: "Custom", isAvailable: true },
//         ],
//       },
//       {
//         title: "Sound effects",
//         features: [
//           { name: "Text to sound effects", value: "Available", isAvailable: true },
//           { name: "Seconds of text to sound effects", value: "Custom" },
//         ],
//       },
//       {
//         title: "Voice Isolator",
//         features: [
//           { name: "Voice isolator", value: "Available", isAvailable: true },
//           { name: "Minutes of voice isolation", value: "Custom" },
//         ],
//       },
//       {
//         title: "Licensing and analytics",
//         features: [
//           { name: "Commercial licence", value: "Available", isAvailable: true },
//           { name: "No attribution requirement", value: "Available", isAvailable: true },
//           { name: "Usage analytics", value: "Available", isAvailable: true },
//         ],
//       },
//       {
//         title: "Quality and formats",
//         features: [
//           { name: "Audio quality", value: "128 kbps, 44.1kHz" },
//           { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
//         ],
//       },
//     ],
//   },
// ];


// // ==============================
// // UTILITIES
// // ==============================

// // Utility function for conditional class names
// const cn = (...classes: (string | boolean | undefined | null)[]) => {
//   return classes.filter(Boolean).join(' ');
// };


// // ==============================
// // COMPONENTS
// // ==============================

// // Component for a single feature row
// const FeatureItem = ({ name, value, isAvailable }: Feature) => (
//   <div className="flex justify-between items-center py-4 border-b  border-gray-200 last:border-b-0">
//     <p className="text-sm text-gray-700 dark:text-gray-300 border-b-2 border-green-950 border-dotted">
//       {name}
//     </p>
//     <div className="flex items-center space-x-2">
//       {isAvailable === false ? (
//         <X className="h-4 w-4 text-gray-500" />
//       ) : (
//         <span className="text-sm font-medium text-gray-900 dark:text-white">{value}</span>
//       )}
//     </div>
//   </div>
// );

// // This is a helper component to create the collapsible effect with a chevron icon
// const CollapsibleSection = ({ title, features }: PlanSection) => {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <Collapsible.Root open={isOpen} onOpenChange={setIsOpen} className="bg-white dark:bg-gray-800 rounded-lg  p-4">
//       <Collapsible.Trigger asChild>
//         <div className="flex justify-between items-center w-full cursor-pointer">
//           <h2 className="text-lg font-semibold">{title}</h2>
//           <ChevronDown
//             className={cn(
//               "h-5 w-5 transition-transform duration-200",
//               isOpen ? "rotate-180" : ""
//             )}
//           />
//         </div>
//       </Collapsible.Trigger>
//       <Collapsible.Content className="mt-4">
//         <div className=" divide-gray-200 dark:divide-gray-700">
//           {features.map((feature, featureIndex) => (
//             <FeatureItem
//               key={featureIndex}
//               name={feature.name}
//               value={feature.value}
//               isAvailable={feature.isAvailable}
//             />
//           ))}
//         </div>
//       </Collapsible.Content>
//     </Collapsible.Root>
//   );
// };


// // The main component which now contains its own state and data logic.
// // It no longer requires any props to be passed to it.
// const PlanDetails = () => {
//   const [selectedPlanName, setSelectedPlanName] = useState<string>("Free");

//   const selectedPlan = allPlans.find(p => p.planName === selectedPlanName);

//   const planNames = allPlans.map(p => p.planName);

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans p-4 pb-20">
//       <div className="max-w-md mx-auto space-y-6">
//         {/* Render the plan details only if a plan is found */}
//         {selectedPlan && (
//           <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 mb-6">
//             {/* Header Section */}
//             <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
//               <div className="flex items-center space-x-2">
//                 <h1 className="text-xl font-semibold">{selectedPlan.planName}</h1>
//                 {selectedPlan.status && (
//                   <span className="bg-gray-100 text-gray-900 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-gray-900 dark:text-gray-300">
//                     {selectedPlan.status}
//                   </span>
//                 )}
//               </div>
//               <p className="text-3xl font-bold mt-2">
//                 {selectedPlan.price}
//                 <span className="text-lg font-normal text-gray-900 dark:text-gray-400">{selectedPlan.pricePeriod}</span>
//               </p>
//               <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
//                 {selectedPlan.priceDescription}
//               </p>
//             </div>

//             {/* Collapsible Sections */}
//             {selectedPlan.sections.map((section, index) => (
//               <CollapsibleSection key={index} title={section.title} features={section.features} />
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Bottom Plan Selector — Mobile Only */} 
//      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t dark:border-gray-700 shadow-md flex flex-col items-center justify-center md:hidden px-4 py-4 space-y-4">
//         <div className="w-full flex items-center space-x-2 overflow-x-auto custom-scrollbar-hidden transition ease-in-out  ">
//             <style>
//                 {
//                     ` .custom-scrollbar-hidden::-webkit-scrollbar {
//                     display:none;
//                     }
//                     custom-scrollbar-hidden
//                     {
//                     -ms-overflow-style:none;
//                     scrollbar-width:none;
//                     }`
//                 }
//             </style>
//           {planNames.map((plan) => (
//             <button
//               key={plan}
//               onClick={() => setSelectedPlanName(plan)}
//               className={cn(
//                 "flex-shrink-0 px-4 py-1 cursor-pointer rounded-xl border text-sm font-medium whitespace-nowrap transition-colors duration-200",
//                 selectedPlanName === plan
//                   ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
//                   : "bg-white text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
//               )}
//             >
//               {plan}
//             </button>
//           ))}
//         </div>

//        <button className="py-2 w-full rounded-lg bg-gray-500 text-white text-sm font-medium whitespace-nowrap hover:bg-gray-800 dark:bg-gray-50 dark:text-black dark:hover:bg-gray-200 transition-colors duration-200">
//           Subscribe
//         </button>
//       </div>
//     </div>
    
//   );
// };

// export default PlanDetails;

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, X } from 'lucide-react';
import * as Collapsible from '@radix-ui/react-collapsible';
import Faq from './faq';

// ==============================
// TYPE DEFINITIONS
// ==============================

// Interface for a single feature row, e.g., "Monthly credits included: 10,000"
interface Feature {
  name: string;
  value: string;
  isAvailable?: boolean;
}

// Interface for a collapsible section, e.g., "Credits" or "Text to Speech"
interface PlanSection {
  title: string;
  features: Feature[];
}

// Interface for a complete mobile plan
interface Plan {
  planName: string;
  status: string;
  price: string;
  priceDescription: string;
  pricePeriod: string;
  sections: PlanSection[];
}


// ==============================
// DATA
// ==============================

// The data structure now conforms to our new types
const allPlans: Plan[] = [
  {
    planName: "Free",
    status: "Current plan",
    price: "$0",
    priceDescription: "for individuals who want to try out the most advanced AI audio",
    pricePeriod: "/forever",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "10,000" },
          { name: "Additional credits cost", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "10,000 credits (~10 min)" },
          { name: "Additional characters (highest quality)", value: "Unavailable", isAvailable: false },
          { name: "Turbo/Flash models", value: "20,000 credits (~20 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "10 min" },
          { name: "Additional characters (turbo/flash)", value: "Unavailable", isAvailable: false },
          { name: "Concurrency limit", value: "2" },
          { name: "Priority", value: "3" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "3 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Unavailable", isAvailable: false },
          { name: "Professional voice cloning", value: "Unavailable", isAvailable: false },
          { name: "Number of Professional Voice Clones", value: "0 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "3" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "12 minutes" },
          { name: "Price per hour included", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "2 hours 30 minutes" },
          { name: "Price per hour included", value: "Unavailable", isAvailable: false },
          { name: "Price per additional hour", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "15 min" },
          { name: "Extra minutes cost", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Unavailable", isAvailable: false },
          { name: "Maximum number of projects", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "5" },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
          { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "250" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "10 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Unavailable", isAvailable: false },
          { name: "No attribution requirement", value: "Unavailable", isAvailable: false },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Starter",
    status: "",
    price: "$5",
    priceDescription: "for hobbyists creating projects with AI audio",
    pricePeriod: "/month",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "30,000" },
          { name: "Additional credits cost", value: "$0.5 per 10,000" , isAvailable: true},
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "30,000 credits (~30 min)" },
          { name: "Additional characters (highest quality)", value: "$0.5 per 10,000", isAvailable: true },
          { name: "Turbo/Flash models", value: "60,000 credits (~60 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "30 min" },
          { name: "Additional characters (turbo/flash)", value: "Unavailable", isAvailable: false },
          { name: "Concurrency limit", value: "2" },
          { name: "Priority", value: "2" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "5 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "Unavailable", isAvailable: false },
          { name: "Number of Professional Voice Clones", value: "0 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "10" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "30 minutes" },
          { name: "Price per hour included", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "5 hours" },
          { name: "Price per hour included", value: "Unavailable", isAvailable: false },
          { name: "Price per additional hour", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "30 min" },
          { name: "Extra minutes cost", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "1" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "15" },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
          { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "500" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "30 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Unavailable", isAvailable: false },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Creator",
    status: "",
    price: "$10",
    priceDescription: "for content creators and small teams",
    pricePeriod: "/month",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "50,000" },
          { name: "Additional credits cost", value: "$1 per 10,000", isAvailable: true },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "50,000 credits (~50 min)" },
          { name: "Additional characters (highest quality)", value: "$1 per 10,000", isAvailable: true },
          { name: "Turbo/Flash models", value: "100,000 credits (~100 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "50 min" },
          { name: "Additional characters (turbo/flash)", value: "$0.5 per 10,000", isAvailable: true },
          { name: "Concurrency limit", value: "5" },
          { name: "Priority", value: "1" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "10 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "1", isAvailable: true },
          { name: "Number of Professional Voice Clones", value: "1 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "20" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "1 hour" },
          { name: "Price per hour included", value: "$5", isAvailable: true },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "10 hours" },
          { name: "Price per hour included", value: "$1", isAvailable: true },
          { name: "Price per additional hour", value: "$0.8", isAvailable: true },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "60 min" },
          { name: "Extra minutes cost", value: "$0.5 per min", isAvailable: true },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "5" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "30" },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
          { name: "Dubbing Studio", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (with watermark)", value: "Unavailable", isAvailable: false },
          { name: "Minutes of video (without watermark)", value: "Unavailable", isAvailable: false },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "1000" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "60 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Available", isAvailable: true },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Pro",
    status: "",
    price: "$20",
    priceDescription: "for professionals needing more power",
    pricePeriod: "/month",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "100,000" },
          { name: "Additional credits cost", value: "$0.8 per 10,000", isAvailable: true },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "100,000 credits (~100 min)" },
          { name: "Additional characters (highest quality)", value: "$0.8 per 10,000", isAvailable: true },
          { name: "Turbo/Flash models", value: "200,000 credits (~200 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "100 min" },
          { name: "Additional characters (turbo/flash)", value: "$0.4 per 10,000", isAvailable: true },
          { name: "Concurrency limit", value: "10" },
          { name: "Priority", value: "0" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "20 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "3", isAvailable: true },
          { name: "Number of Professional Voice Clones", value: "3 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "50" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "2 hours" },
          { name: "Price per hour included", value: "$4", isAvailable: true },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "20 hours" },
          { name: "Price per hour included", value: "$0.8", isAvailable: true },
          { name: "Price per additional hour", value: "$0.6", isAvailable: true },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "120 min" },
          { name: "Extra minutes cost", value: "$0.4 per min", isAvailable: true },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "10" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "60" },
          { name: "Minutes of video (without watermark)", value: "30", isAvailable: true },
          { name: "Dubbing Studio", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "60", isAvailable: true },
          { name: "Minutes of video (without watermark)", value: "30", isAvailable: true },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "2000" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "120 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Available", isAvailable: true },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Scale",
    status: "",
    price: "$50",
    priceDescription: "for scaling teams and businesses",
    pricePeriod: "/month",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "500,000" },
          { name: "Additional credits cost", value: "$0.5 per 10,000", isAvailable: true },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "500,000 credits (~500 min)" },
          { name: "Additional characters (highest quality)", value: "$0.5 per 10,000", isAvailable: true },
          { name: "Turbo/Flash models", value: "1,000,000 credits (~1000 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "500 min" },
          { name: "Additional characters (turbo/flash)", value: "$0.25 per 10,000", isAvailable: true },
          { name: "Concurrency limit", value: "20" },
          { name: "Priority", value: "0" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "50 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "5", isAvailable: true },
          { name: "Number of Professional Voice Clones", value: "5 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "100" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "5 hours" },
          { name: "Price per hour included", value: "$3", isAvailable: true },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "50 hours" },
          { name: "Price per hour included", value: "$0.6", isAvailable: true },
          { name: "Price per additional hour", value: "$0.4", isAvailable: true },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "300 min" },
          { name: "Extra minutes cost", value: "$0.25 per min", isAvailable: true },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "25" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "120" },
          { name: "Minutes of video (without watermark)", value: "60", isAvailable: true },
          { name: "Dubbing Studio", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "120", isAvailable: true },
          { name: "Minutes of video (without watermark)", value: "60", isAvailable: true },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "5000" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "300 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Available", isAvailable: true },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Business",
    status: "",
    price: "$100",
    priceDescription: "for large businesses with high demands",
    pricePeriod: "/month",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "1,000,000" },
          { name: "Additional credits cost", value: "$0.3 per 10,000", isAvailable: true },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "1,000,000 credits (~1000 min)" },
          { name: "Additional characters (highest quality)", value: "$0.3 per 10,000", isAvailable: true },
          { name: "Turbo/Flash models", value: "2,000,000 credits (~2000 min)" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "1000 min" },
          { name: "Additional characters (turbo/flash)", value: "$0.15 per 10,000", isAvailable: true },
          { name: "Concurrency limit", value: "40" },
          { name: "Priority", value: "0" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "100 voices" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "10", isAvailable: true },
          { name: "Number of Professional Voice Clones", value: "10 PVCs" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "200" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "10 hours" },
          { name: "Price per hour included", value: "$2", isAvailable: true },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "100 hours" },
          { name: "Price per hour included", value: "$0.4", isAvailable: true },
          { name: "Price per additional hour", value: "$0.2", isAvailable: true },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "600 min" },
          { name: "Extra minutes cost", value: "$0.15 per min", isAvailable: true },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "50" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "240" },
          { name: "Minutes of video (without watermark)", value: "120", isAvailable: true },
          { name: "Dubbing Studio", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "240", isAvailable: true },
          { name: "Minutes of video (without watermark)", value: "120", isAvailable: true },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "10000" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "600 min" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Available", isAvailable: true },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
  {
    planName: "Enterprise",
    status: "",
    price: "Custom",
    priceDescription: "for custom solutions and dedicated support",
    pricePeriod: "",
    sections: [
      {
        title: "Credits",
        features: [
          { name: "Monthly credits included", value: "Custom" },
          { name: "Additional credits cost", value: "Custom" },
        ],
      },
      {
        title: "Text to Speech",
        features: [
          { name: "Highest quality models", value: "Custom" },
          { name: "Additional characters (highest quality)", value: "Custom" },
          { name: "Turbo/Flash models", value: "Custom" },
        ],
      },
      {
        title: "Speech to Speech",
        features: [
          { name: "Minutes of speech to speech", value: "Custom" },
          { name: "Additional characters (turbo/flash)", value: "Custom" },
          { name: "Concurrency limit", value: "Custom" },
          { name: "Priority", value: "0" },
        ],
      },
      {
        title: "Voices",
        features: [
          { name: "Custom voices", value: "Custom" },
          { name: "Synthetic voice design", value: "Available", isAvailable: true },
          { name: "Instant voice cloning", value: "Available", isAvailable: true },
          { name: "Professional voice cloning", value: "Custom", isAvailable: true },
          { name: "Number of Professional Voice Clones", value: "Custom" },
        ],
      },
      {
        title: "Studio",
        features: [
          { name: "Access to Studio", value: "Available", isAvailable: true },
          { name: "Maximum number of Studio projects", value: "Custom" },
        ],
      },
      {
        title: "Speech to text UI",
        features: [
          { name: "Speech to text UI access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "Custom" },
          { name: "Price per hour included", value: "Custom", isAvailable: true },
        ],
      },
      {
        title: "Speech to text API",
        features: [
          { name: "Speech to text API access", value: "Available", isAvailable: true },
          { name: "Hours included", value: "Custom" },
          { name: "Price per hour included", value: "Custom", isAvailable: true },
          { name: "Price per additional hour", value: "Custom", isAvailable: true },
        ],
      },
      {
        title: "Conversation AI",
        features: [
          { name: "Access to Conversation AI", value: "Available", isAvailable: true },
          { name: "Minutes of Conversational AI", value: "Custom" },
          { name: "Extra minutes cost", value: "Custom", isAvailable: true },
        ],
      },
      {
        title: "Audio Native",
        features: [
          { name: "Access to Audio Native", value: "Available", isAvailable: true },
          { name: "Maximum number of projects", value: "Custom" },
        ],
      },
      {
        title: "Dubbing Studio",
        features: [
          { name: "Automatic dubbing", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "Custom" },
          { name: "Minutes of video (without watermark)", value: "Custom", isAvailable: true },
          { name: "Dubbing Studio", value: "Available", isAvailable: true },
          { name: "Minutes of video (with watermark)", value: "Custom", isAvailable: true },
          { name: "Minutes of video (without watermark)", value: "Custom", isAvailable: true },
        ],
      },
      {
        title: "Sound effects",
        features: [
          { name: "Text to sound effects", value: "Available", isAvailable: true },
          { name: "Seconds of text to sound effects", value: "Custom" },
        ],
      },
      {
        title: "Voice Isolator",
        features: [
          { name: "Voice isolator", value: "Available", isAvailable: true },
          { name: "Minutes of voice isolation", value: "Custom" },
        ],
      },
      {
        title: "Licensing and analytics",
        features: [
          { name: "Commercial licence", value: "Available", isAvailable: true },
          { name: "No attribution requirement", value: "Available", isAvailable: true },
          { name: "Usage analytics", value: "Available", isAvailable: true },
        ],
      },
      {
        title: "Quality and formats",
        features: [
          { name: "Audio quality", value: "128 kbps, 44.1kHz" },
          { name: "API formats", value: "16kHz PCM, 128 kbps MP3, uLaw" },
        ],
      },
    ],
  },
];


// ==============================
// UTILITIES
// ==============================

// Utility function for conditional class names
const cn = (...classes: (string | boolean | undefined | null)[]) => {
  return classes.filter(Boolean).join(' ');
};


// ==============================
// COMPONENTS
// ==============================

// Component for a single feature row
const FeatureItem = ({ name, value, isAvailable }: Feature) => (
  <div className="flex justify-between items-center py-4 border-b  border-gray-200 last:border-b-0">
    <p className="text-sm text-gray-700 dark:text-gray-300 border-b-2 border-green-950 border-dotted">
      {name}
    </p>
    <div className="flex items-center space-x-2">
      {isAvailable === false ? (
        <X className="h-4 w-4 text-gray-500" />
      ) : (
        <span className="text-sm font-medium text-gray-900 dark:text-white">{value}</span>
      )}
    </div>
  </div>
);

// This is a helper component to create the collapsible effect with a chevron icon
const CollapsibleSection = ({ title, features }: PlanSection) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Collapsible.Root open={isOpen} onOpenChange={setIsOpen} className="bg-white dark:bg-gray-800 rounded-lg  p-4">
      <Collapsible.Trigger asChild>
        <div className="flex justify-between items-center w-full cursor-pointer">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ChevronDown
            className={cn(
              "h-5 w-5 transition-transform duration-200",
              isOpen ? "rotate-180" : ""
            )}
          />
        </div>
      </Collapsible.Trigger>
      <Collapsible.Content className="mt-4">
        <div className=" divide-gray-200 dark:divide-gray-700">
          {features.map((feature, featureIndex) => (
            <FeatureItem
              key={featureIndex}
              name={feature.name}
              value={feature.value}
              isAvailable={feature.isAvailable}
            />
          ))}
        </div>
      </Collapsible.Content>
    </Collapsible.Root>
  );
};


// The main component which now contains its own state and data logic.
// It no longer requires any props to be passed to it.

const PlanDetails = () => {
  const [selectedPlanName, setSelectedPlanName] = useState<string>("Free");
  const [isBarFixed, setIsBarFixed] = useState(true);

  const planSelectorRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const selectedPlan = allPlans.find((p) => p.planName === selectedPlanName);
  const planNames = allPlans.map((p) => p.planName);

  useEffect(() => {
    const handleScroll = () => {
      if (planSelectorRef.current && sentinelRef.current) {
        const sentinelTop = sentinelRef.current.getBoundingClientRect().top;
        const viewportHeight = window.innerHeight;

        // When sentinel is at or above the bottom of viewport,
        // we stop fixing the bar so it doesn't overlap footer.
        if (sentinelTop <= viewportHeight) {
          setIsBarFixed(false);
        } else {
          setIsBarFixed(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans p-4 pb-28 relative">
      <div className="max-w-md mx-auto space-y-6">
        {/* Plan Card */}
        {selectedPlan && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 mb-6">
            {/* Header */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-semibold">{selectedPlan.planName}</h1>
                {selectedPlan.status && (
                  <span className="bg-gray-100 text-gray-900 text-xs font-semibold px-2.5 py-0.5 rounded-full dark:bg-gray-900 dark:text-gray-300">
                    {selectedPlan.status}
                  </span>
                )}
              </div>
              <p className="text-3xl font-bold mt-2">
                {selectedPlan.price}
                <span className="text-lg font-normal text-gray-900 dark:text-gray-400">
                  {selectedPlan.pricePeriod}
                </span>
              </p>
              <p className="text-md text-gray-500 dark:text-gray-400 mt-1">
                {selectedPlan.priceDescription}
              </p>
            </div>

            {/* Collapsible Sections */}
            {selectedPlan.sections.map((section, index) => (
              <CollapsibleSection
                key={index}
                title={section.title}
                features={section.features}
              />
            ))}
          </div>
        )}

        {/* Sentinel div that triggers unfixing the bar */}
        <div ref={sentinelRef} className="h-12"></div>
      </div>

      {/* Mobile Plan Selector - Fixed bottom, hidden on md+ */}
      <div
        ref={planSelectorRef}
        className={`md:hidden ${
          isBarFixed ? "fixed bottom-0" : "absolute "
        } left-0 right-0 z-50 bg-white dark:bg-gray-800 border-t  dark:border-gray-700 shadow-md px-4 py-4 space-y-4  transition-all duration-300`}
      >
        <div className="w-full flex items-center space-x-2 overflow-x-auto custom-scrollbar-hidden">
          <style>
            {`
              .custom-scrollbar-hidden::-webkit-scrollbar {
                display: none;
              }
              .custom-scrollbar-hidden {
                -ms-overflow-style: none;
                scrollbar-width: none;
              }
            `}
          </style>
          {planNames.map((plan) => (
            <button
              key={plan}
              onClick={() => setSelectedPlanName(plan)}
              className={cn(
                "flex-shrink-0 px-4 py-1 cursor-pointer rounded-xl border text-sm font-medium whitespace-nowrap transition-colors duration-200",
                selectedPlanName === plan
                  ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                  : "bg-white text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
            >
              {plan}
            </button>
          ))}
        </div>
        <button className="py-2 w-full rounded-lg bg-gray-500 text-white text-sm font-medium whitespace-nowrap hover:bg-gray-800 dark:bg-gray-50 dark:text-black dark:hover:bg-gray-200 transition-colors duration-200">
          Subscribe
        </button>
      </div>

      {/* FAQ Section - show only on md+ (desktop/tablet), hide on mobile */}
      {/* <div className="hidden md:block mt-10 p-4 bg-white">
        <Faq />
      </div> */}
    </div>
  );
};

export default PlanDetails;
