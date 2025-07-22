import React from 'react';

// --- Interface Definitions ---
interface FeatureDetails {
  monthlyIncluded?: string | boolean | number;
  additionalCost?: string | boolean | number;
  textToSpeech?: boolean;
  highestQualityModels?: string;
  additionalCharactersHQ?: string | boolean;
  turboFlashModels?: boolean;
  additionalCharactersTF?: string | boolean;
  concurrencyLimit?: string;
  priority?: string;
  speechToSpeech?: boolean;
  minutes?: string;
  customVoices?: string;
  syntheticVoiceDesign?: boolean;
  instantVoiceCloning?: boolean;
  professionalVoiceCloning?: boolean;
  numProfessionalVoiceClones?: string;
  accessToStudio?: boolean;
  maxStudioProjects?: string;
  access?: boolean;
  hoursIncluded?: string;
  pricePerHourIncluded?: string | boolean;
  pricePerAdditionalHour?: string | boolean;
  extraMinutesCost?: string;
  maxProjects?: string | boolean;
  automaticDubbing?: boolean;
  minutesVideoWatermark?: string;
  minutesVideoNoWatermark?: string | boolean;
  textToSoundEffects?: boolean;
  secondsTextToSoundEffects?: string | boolean;
  voiceIsolator?: boolean;
  minutesVoiceIsolation?: string;
  commercialLicense?: boolean;
  noAttributionRequirement?: boolean;
  usageAnalytics?: boolean;
  audioQuality?: string;
  apiFormats?: string;
}

interface Plan {
  name: string;
  isMostPopular: boolean; // Must be explicitly true or false
  price: string;
  period: string;
  description: string;
  buttonText: string;
  originalPrice?: string; // Optional
  isCurrentPlan?: boolean; // Optional
  features: {
    credits: FeatureDetails;
    textToSpeech: FeatureDetails;
    speechToSpeech: FeatureDetails;
    voices: FeatureDetails;
    studio: FeatureDetails;
    speechToTextUI: FeatureDetails;
    speechToTextAPI: FeatureDetails;
    conversationAI: FeatureDetails;
    audioNative: FeatureDetails;
    dubbingStudio: FeatureDetails;
    soundEffects: FeatureDetails;
    voiceIsolator: FeatureDetails;
    licensingAnalytics: FeatureDetails;
    qualityFormats: FeatureDetails;
  };
}

interface PricingPlansProps {
  plansData: Plan[];
}

// --- Helper Function ---
const renderIcon = (value: boolean | string | number | null | undefined) => {
  if (
    value === true ||
    (typeof value === 'string' && value !== "false" && value !== "0" && value !== "Unavailable") ||
    (typeof value === 'number' && value > 0)
  ) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-check w-4 h-4 shrink-0 text-gray-alpha-950"
      >
        <path d="M20 6 9 17l-5-5"></path>
      </svg>
    );
  } else if (
    value === false ||
    value === "false" ||
    value === "0" ||
    value === "Unavailable" ||
    value === null ||
    value === undefined ||
    (typeof value === 'number' && value <= 0)
  ) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-x w-4 h-4 shrink-0 text-gray-alpha-950"
      >
        <path d="M18 6 6 18"></path>
        <path d="m6 6 12 12"></path>
      </svg>
    );
  }
  return null;
};

// --- PricingPlans Component ---
const PricingPlans = ({ plansData }: PricingPlansProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {plansData.map((plan, index) => (
        <div
          key={index}
          className={`bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center relative ${
            plan.isMostPopular ? 'border-2 border-blue-600' : ''
          }`}
        >
          {plan.isMostPopular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
              ✨ Most Popular
            </div>
          )}
          <div className="p-1 rounded-[24px]">
            <div className="h-10 hstack justify-center"></div>
            <div className="basis-full pt-6 rounded-[20px] bg-background border-transparent">
              <div className="h-44 w-[280px] grow">
                <div className="sticky top-0 p-5 py-0 stack gap-3">
                  <div className="stack gap-1 md:gap-3">
                    <div className="hstack gap-2 w-full items-center justify-start md:justify-between">
                      <p className="text-lg text-foreground font-medium">
                        {plan.name}
                      </p>
                      {plan.isCurrentPlan && (
                        <div className="inline-flex items-center text-xs px-2.5 h-6 rounded-full font-medium transition-colors whitespace-nowrap focus-ring border border-transparent bg-gray-100 text-gray-900">
                          Current plan
                        </div>
                      )}
                    </div>
                    <div className="" style={{ height: `36px` }}>
                      <div>
                        <div style={{ opacity: `1` }}>
                          <div className="hstack items-baseline gap-2">
                            {plan.originalPrice && (
                              <span className="text-lg font-medium text-gray-600 line-through mr-2">
                                {plan.originalPrice}
                              </span>
                            )}
                            <p className="text-foreground font-bold text-3xl">
                              {plan.price}
                              <span className="text-md text-foreground font-normal">
                                {plan.period}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-10">
                      <p className="text-md text-subtle font-normal">
                        {plan.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <button
                      data-loading="false"
                      className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-alpha-300 disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 h-9 px-3 rounded-[10px] w-full"
                    >
                      {plan.buttonText}
                    </button>
                  </div>
                </div>
              </div>

              {/* Feature Sections - The rest of your feature display logic goes here */}
              {/* This part of the code is extensive; I'm truncating for brevity,
                  but it should be the full feature list as provided in previous responses. */}

              {/* Credits Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Monthly Included Credits
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.credits.monthlyIncluded)}
                      <p className="text-sm">
                        {plan.features.credits.monthlyIncluded}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Additional Credits Cost
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                       {renderIcon(plan.features.credits.additionalCost)}
                      <p className="text-sm">
                        {plan.features.credits.additionalCost || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ... (rest of the feature sections as in previous responses) ... */}
              {/* Text to Speech Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Text to Speech
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                        {renderIcon(plan.features.textToSpeech.textToSpeech)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.textToSpeech ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Highest Quality Models
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.textToSpeech.highestQualityModels)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.highestQualityModels}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Additional Characters (HQ)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                        {renderIcon(plan.features.textToSpeech.additionalCharactersHQ)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.additionalCharactersHQ || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Turbo Flash Models
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                        {renderIcon(plan.features.textToSpeech.turboFlashModels)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.turboFlashModels ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Additional Characters (TF)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                        {renderIcon(plan.features.textToSpeech.additionalCharactersTF)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.additionalCharactersTF || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Concurrency Limit
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.textToSpeech.concurrencyLimit)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.concurrencyLimit}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Priority
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.textToSpeech.priority)}
                      <p className="text-sm">
                        {plan.features.textToSpeech.priority}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Speech to Speech Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Speech to Speech
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                        {renderIcon(plan.features.speechToSpeech.speechToSpeech)}
                      <p className="text-sm">
                        {plan.features.speechToSpeech.speechToSpeech ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Speech to Speech Minutes
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToSpeech.minutes)}
                      <p className="text-sm">
                        {plan.features.speechToSpeech.minutes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Voices Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Custom Voices
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voices.customVoices)}
                      <p className="text-sm">
                        {plan.features.voices.customVoices}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Synthetic Voice Design
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voices.syntheticVoiceDesign)}
                      <p className="text-sm">
                        {plan.features.voices.syntheticVoiceDesign ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Instant Voice Cloning
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voices.instantVoiceCloning)}
                      <p className="text-sm">
                        {plan.features.voices.instantVoiceCloning ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Professional Voice Cloning
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voices.professionalVoiceCloning)}
                      <p className="text-sm">
                        {plan.features.voices.professionalVoiceCloning ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      No. of Professional Voice Clones
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voices.numProfessionalVoiceClones)}
                      <p className="text-sm">
                        {plan.features.voices.numProfessionalVoiceClones}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Studio Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Access to Studio
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.studio.accessToStudio)}
                      <p className="text-sm">
                        {plan.features.studio.accessToStudio ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Max Studio Projects
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.studio.maxStudioProjects)}
                      <p className="text-sm">
                        {plan.features.studio.maxStudioProjects}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Speech to Text UI Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Speech to Text UI Access
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextUI.access)}
                      <p className="text-sm">
                        {plan.features.speechToTextUI.access ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Hours Included (UI)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextUI.hoursIncluded)}
                      <p className="text-sm">
                        {plan.features.speechToTextUI.hoursIncluded}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Price per Hour (UI)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextUI.pricePerHourIncluded)}
                      <p className="text-sm">
                        {plan.features.speechToTextUI.pricePerHourIncluded || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Speech to Text API Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Speech to Text API Access
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextAPI.access)}
                      <p className="text-sm">
                        {plan.features.speechToTextAPI.access ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Hours Included (API)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextAPI.hoursIncluded)}
                      <p className="text-sm">
                        {plan.features.speechToTextAPI.hoursIncluded}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Price per Hour (API)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextAPI.pricePerHourIncluded)}
                      <p className="text-sm">
                        {plan.features.speechToTextAPI.pricePerHourIncluded || "N/A"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Price per Additional Hour (API)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.speechToTextAPI.pricePerAdditionalHour)}
                      <p className="text-sm">
                        {plan.features.speechToTextAPI.pricePerAdditionalHour || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conversation AI Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Conversation AI Access
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.conversationAI.access)}
                      <p className="text-sm">
                        {plan.features.conversationAI.access ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Conversation AI Minutes
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.conversationAI.minutes)}
                      <p className="text-sm">
                        {plan.features.conversationAI.minutes}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Extra Minutes Cost (Conversation AI)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.conversationAI.extraMinutesCost)}
                      <p className="text-sm">
                        {plan.features.conversationAI.extraMinutesCost}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Audio Native Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Audio Native Access
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.audioNative.access)}
                      <p className="text-sm">
                        {plan.features.audioNative.access ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Max Audio Native Projects
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.audioNative.maxProjects)}
                      <p className="text-sm">
                        {plan.features.audioNative.maxProjects || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dubbing Studio Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Automatic Dubbing
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.dubbingStudio.automaticDubbing)}
                      <p className="text-sm">
                        {plan.features.dubbingStudio.automaticDubbing ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Video Minutes (Watermark)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.dubbingStudio.minutesVideoWatermark)}
                      <p className="text-sm">
                        {plan.features.dubbingStudio.minutesVideoWatermark}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Video Minutes (No Watermark)
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.dubbingStudio.minutesVideoNoWatermark)}
                      <p className="text-sm">
                        {plan.features.dubbingStudio.minutesVideoNoWatermark || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sound Effects Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Text to Sound Effects
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.soundEffects.textToSoundEffects)}
                      <p className="text-sm">
                        {plan.features.soundEffects.textToSoundEffects ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Seconds Text to Sound Effects
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.soundEffects.secondsTextToSoundEffects)}
                      <p className="text-sm">
                        {plan.features.soundEffects.secondsTextToSoundEffects || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Voice Isolator Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Voice Isolator
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voiceIsolator.voiceIsolator)}
                      <p className="text-sm">
                        {plan.features.voiceIsolator.voiceIsolator ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Minutes Voice Isolation
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.voiceIsolator.minutesVoiceIsolation)}
                      <p className="text-sm">
                        {plan.features.voiceIsolator.minutesVoiceIsolation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Licensing and Analytics Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Commercial License
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.licensingAnalytics.commercialLicense)}
                      <p className="text-sm">
                        {plan.features.licensingAnalytics.commercialLicense ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      No Attribution Requirement
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.licensingAnalytics.noAttributionRequirement)}
                      <p className="text-sm">
                        {plan.features.licensingAnalytics.noAttributionRequirement ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Usage Analytics
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.licensingAnalytics.usageAnalytics)}
                      <p className="text-sm">
                        {plan.features.licensingAnalytics.usageAnalytics ? "Included" : "Not Included"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quality and Formats Section */}
              <div className="md:px-5 md:pr-5">
                <div aria-hidden="true" className="flex h-12 md:h-24 lg:h-20 w-0 md:w-auto"></div>
                <div className="w-full divide-y border-b">
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      Audio Quality
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.qualityFormats.audioQuality)}
                      <p className="text-sm">
                        {plan.features.qualityFormats.audioQuality}
                      </p>
                    </div>
                  </div>
                  <div className="md:h-[3.125rem] lg:h-11 flex w-full grow items-center text-sm">
                    <p className="text-foreground font-normal py-3 underline-offset-4 text-sm">
                      API Formats
                    </p>
                    <div className="hstack gap-2 text-right md:text-left md:items-center pl-4 md:pl-0">
                      {renderIcon(plan.features.qualityFormats.apiFormats)}
                      <p className="text-sm">
                        {plan.features.qualityFormats.apiFormats}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PricingPlans;