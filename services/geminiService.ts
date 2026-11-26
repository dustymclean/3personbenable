import { GoogleGenAI, Type, Schema } from "@google/genai";
import { OptimizedBoard, OptimizedPin, PersonalizationAnswers } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using gemini-2.5-flash for structured text generation and SEO optimization
const MODEL_NAME = "gemini-2.5-flash";

// Schema for Single Item Optimization
const pinSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    productName: { 
      type: Type.STRING, 
      description: "A highly optimized, search-friendly product title including Brand, Model, and Key High-Converting Benefit." 
    },
    note: { 
      type: Type.STRING, 
      description: "A long, vivid, entertaining, and authentic story/review (220-350 words). Must feel 100% true, humorous/relatable, conversational, and packed with specific real-world testing observations, funny anecdotes, and practical comparisons. Seamlessly woven with high-intent SEO queries. Zero AI fluff." 
    },
    storyAngle: {
      type: Type.STRING,
      description: "A 1-sentence summary of the unique personal story or testing angle used."
    },
    category: { 
      type: Type.STRING, 
      description: "The best Benable board category for this item." 
    },
    tags: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING }, 
      description: "6-8 high-volume, long-tail search tags." 
    },
    seoBreakdown: {
      type: Type.OBJECT,
      properties: {
        primaryKeyword: { type: Type.STRING, description: "Primary high-volume search term." },
        longTailKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4 natural long-tail phrases embedded in the review." },
        searchIntent: { type: Type.STRING, description: "Transactional, Commercial Investigation, or High-Intent Problem-Solving." },
        buyerQueries: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 high-converting exact buyer Google/TikTok search queries." }
      },
      required: ["primaryKeyword", "longTailKeywords", "searchIntent", "buyerQueries"]
    },
    monetization: {
      type: Type.OBJECT,
      properties: {
        conversionTrigger: { type: Type.STRING, description: "The psychological buying trigger (e.g., 'Buy It For Life Justification', 'Saves 3 Hours/Day', 'Stop Wasting Money on Dupes')." },
        recommendedAffiliateNetworks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Best paying affiliate networks for this specific product (e.g. Amazon Associates, LTK, ShopMy, Brand Direct)." },
        estimatedCommissionTier: { type: Type.STRING, description: "HIGH_TICKET, HIGH_VOLUME, NICHE_PREMIUM, or EVERYDAY_ESSENTIAL" },
        estimatedCommissionRate: { type: Type.STRING, description: "e.g. '8% - 15% ($12 - $35 per sale)'" },
        callToActionHooks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 witty, non-pushy, high-converting CTA phrases to get clicks." }
      },
      required: ["conversionTrigger", "recommendedAffiliateNetworks", "estimatedCommissionTier", "estimatedCommissionRate", "callToActionHooks"]
    },
    multiPlatform: {
      type: Type.OBJECT,
      properties: {
        benablePost: { type: Type.STRING, description: "The primary long-form Benable note formatted with clean paragraph breaks." },
        pinterestTitle: { type: Type.STRING, description: "High-CTR Pinterest Pin title (under 95 chars, curiosity-driven)." },
        pinterestDescription: { type: Type.STRING, description: "Search-optimized Pinterest description with keywords and hashtags." },
        socialCaption: { type: Type.STRING, description: "Instagram/TikTok caption with punchy opening hook and bio link prompt." },
        newsletterSnippet: { type: Type.STRING, description: "A quick 3-sentence email blurb for a weekly curated roundup." }
      },
      required: ["benablePost", "pinterestTitle", "pinterestDescription", "socialCaption", "newsletterSnippet"]
    }
  },
  required: ["productName", "note", "storyAngle", "category", "tags", "seoBreakdown", "monetization", "multiPlatform"]
};

// Schema for Full Board Generation
const boardSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A catchy, high-converting 'Hook' title that triggers intense curiosity and search clicks (e.g., 'The Only 11 Kitchen Tools I Didn\\'t Regret Buying After 5 Years of Cooking')." },
    description: { type: Type.STRING, description: "An entertaining, authoritative, and deeply personal curator introduction (150-220 words). Sets up the real-life testing backstory, funny trials and tribulations, and strict curation rules." },
    curatorBackstory: { type: Type.STRING, description: "A witty 2-3 sentence 'Why Trust Me' credential." },
    category: { type: Type.STRING, description: "Primary category for this board (e.g. Travel, Tech & Electronics, Beauty & Wellness, Home & Living, Fashion & Style)." },
    monetizationSummary: {
      type: Type.OBJECT,
      properties: {
        estimatedMonthlyRevenueRange: { type: Type.STRING, description: "e.g. '$350 - $1,400 / mo based on 5k monthly board views'" },
        topAffiliatePartners: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of top 3-4 affiliate programs to monetize this board with." },
        highIntentAngle: { type: Type.STRING, description: "The core commercial thesis that makes readers click and buy." }
      },
      required: ["estimatedMonthlyRevenueRange", "topAffiliatePartners", "highIntentAngle"]
    },
    sections: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          sectionTitle: { type: Type.STRING, description: "Witty, thematic section title (e.g. 'Daily Workhorses That Never Let Me Down', 'Overhyped Mistakes Avoided')." },
          sectionDescription: { type: Type.STRING, description: "A detailed 3-5 sentence description with personal flair explaining the curation logic." },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                productName: { type: Type.STRING, description: "SEO optimized title (Brand + Model + Signature Perk)." },
                brand: { type: Type.STRING },
                note: { type: Type.STRING, description: "Long, deeply entertaining, and candid true-feeling review (160-250 words). Relatable, funny or thoughtful real-life usage scenarios, specific tactile details, what cheap competitors get wrong, and why it pays for itself. Zero cliché AI phrases." },
                storySnippet: { type: Type.STRING, description: "A punchy 1-sentence hilarious or eye-opening testing takeaway." },
                potentialRetailer: { type: Type.STRING, description: "Top retailer / affiliate network (Amazon, Sephora, Nordstrom, REI, Target, Direct)." },
                tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "4-6 relevant SEO search tags." },
                pros: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 crisp, specific highlight bullet points." },
                priceRange: { type: Type.STRING, description: "Estimated price tier (e.g. '$', '$$', '$$$', '$49-$99')." },
                commissionEstimate: { type: Type.STRING, description: "e.g. 'Approx. $8.50 per sale (10% comm)'" },
                conversionHook: { type: Type.STRING, description: "A high-conversion buyer prompt (e.g. 'Grab this before holiday shipping delays kick in')." }
              },
              required: ["productName", "brand", "note", "storySnippet", "potentialRetailer", "tags", "pros", "priceRange", "commissionEstimate", "conversionHook"]
            }
          }
        },
        required: ["sectionTitle", "sectionDescription", "items"]
      }
    }
  },
  required: ["title", "description", "curatorBackstory", "category", "monetizationSummary", "sections"]
};

export const optimizeSinglePin = async (
  input: string, 
  personalization?: PersonalizationAnswers
): Promise<OptimizedPin> => {
  const p = personalization || {};
  
  const personalizationContext = `
    PERSONALIZATION & USER ANSWERS (INJECT DEEPLY INTO THE STORY):
    - Real Personal Experience / Testing Story: "${p.personalExperience || 'Used extensively in real life; thoroughly tested against competing brands; saved countless hours and money.'}"
    - Target Buyer Persona: "${p.targetAudience || 'Discerning, value-conscious shoppers looking for authentic recommendations without marketing fluff.'}"
    - Tone & Humor Style: "${p.toneStyle || 'Brutally honest, witty, deeply entertaining, conversational, and transparent.'}"
    - Monetization & Psychological Buying Trigger: "${p.monetizationTrigger || 'High ROI / Buy-It-For-Life justification (pays for itself immediately).'}"
    - Affiliate Network Focus: "${p.affiliateNetwork || 'Amazon Associates & Benable Auto-Affiliate'}"
    - Custom Affiliate Tag / Handle: "${p.customAffiliateTag || ''}"
  `;

  const prompt = `
    You are a legendary Benable Affiliate Strategist, Viral Copywriter, and Truth-Telling Curator.
    
    GOAL: Turn this item into an irresistible, entertaining, long-form, true-feeling recommendation that prints affiliate revenue and ranks #1 on Google and Benable search.
    
    ITEM / URL: "${input}"
    
    ${personalizationContext}
    
    CRITICAL COPYWRITING & STORYTELLING RULES:
    1. **LENGTH & DEPTH (220-350 words in note):** Do NOT write short superficial copy. Write an engaging, multi-paragraph story that reads like a candid chat over coffee with a savvy friend who knows every insider secret.
    2. **ENTERTAINING, VIVID & 100% TRUE VIBE:**
       - Use vivid storytelling: describe the exact friction before having this product, the moment of revelation, quirky nuances, tactile details (materials, weight, clickiness, durability).
       - Add dry wit, relatable humor, or candid observations ("I was fully prepared to return this on day 2, but...").
       - Mention what lesser alternatives get wrong and why this specific model fixes that headache.
    3. **HIGH CONVERSION BUYER PSYCHOLOGY (ADVANCED MONEY MAKING MACHINE):**
       - Frame the purchase as a smart, money-saving or quality-of-life upgrade.
       - Address common buyer hesitations directly with honest disclaimers to build supreme trust.
    4. **ORGANIC SEMANTIC SEO:**
       - Weave high-intent search queries naturally into dialogue and sentences ("if you're trying to figure out which X is actually worth the hype...", "best portable X for long flights").
    5. **NO AI CLICHÉS:**
       - STRICTLY BANNED: "game-changer", "must-have", "in today's fast-paced world", "elevate your", "look no further", "unleash", "delve".
    
    Return strict JSON matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: pinSchema,
      temperature: 0.75
    }
  });

  if (!response.text) throw new Error("No response from Gemini");
  const parsed = JSON.parse(response.text) as OptimizedPin;
  parsed.personalization = p;
  return parsed;
};

export const generateOptimizedBoard = async (
  topic: string, 
  soleSourceUrl?: string,
  personalization?: PersonalizationAnswers
): Promise<OptimizedBoard> => {
  const p = personalization || {};
  
  const affiliateLogic = soleSourceUrl 
    ? `**SOLE SOURCE REQUIRED**: All recommended items MUST be available at ${soleSourceUrl}. Ensure keywords related to ${soleSourceUrl}'s inventory are used.`
    : `**Affiliate Strategy**: Prioritize items from major affiliate networks (${p.affiliateNetwork || 'Amazon, Nordstrom, Sephora, REI, Target, ShopMy, Direct'}). Optimize for high commission & high buyer intent.`;

  const personalizationContext = `
    PERSONALIZATION & USER ANSWERS (INJECT DEEPLY INTO THE CURATION):
    - Real Personal Experience / Testing Story: "${p.personalExperience || 'Curated from years of real-world trials, ruthless filtering, and hands-on testing.'}"
    - Target Buyer Persona: "${p.targetAudience || 'Smart shoppers seeking curated gold without wasted research time.'}"
    - Tone & Humor Style: "${p.toneStyle || 'Witty, brutally honest, entertaining, authentic, and authoritative.'}"
    - Monetization & Buying Trigger: "${p.monetizationTrigger || 'The Anti-Dupe / Stop Wasting Money on Cheap Fakes'}"
    - Custom Affiliate Tag / Handle: "${p.customAffiliateTag || ''}"
  `;

  const prompt = `
    You are a legendary Benable Affiliate Strategist and High-Conversion Board Architect.
    
    GOAL: Create an ultra-high-converting, deeply entertaining, and comprehensive Benable board on: "${topic}".
    This board must function as a passive revenue generation machine while delivering genuine value to readers.
    
    ${personalizationContext}
    
    STRICT MASTER CURATION GUIDELINES:
    1. **HOOK TITLE & BACKSTORY DESCRIPTION:**
       - Create an irresistible, click-worthy "Hook" title that sparks intense curiosity.
       - The board description must be a rich, entertaining 150-220 word introduction establishing true authority, funny testing misadventures, and the exact philosophy of this list.
    2. **ENTERTAINING, LONG-FORM ITEM REVIEWS (160-250 words per item):**
       - Each item review must read like a brilliant, honest review from someone who actually owns, uses, and obsesses over it.
       - Include sensory details, real-world utility, funny quirks, and direct comparison to cheap alternatives.
    3. **STRUCTURE & VOLUME:**
       - Exactly 10-12 items divided across 3 cohesive, thematic sections.
       - Each section requires an evocative title and 3-5 sentence curation note.
    4. **MONETIZATION & AFFILIATE CONVERSION:**
       - ${affiliateLogic}
       - Provide clear estimated commission, key highlights (pros), price tier, and actionable buyer conversion hooks for every single item.
       - Estimate realistic monthly board earnings based on 5k-10k views.
    5. **NO AI FLUFF:**
       - Ban generic buzzwords ("seamless", "elevate", "game-changer", "unleash", "delve"). Write with personality, flavor, and punchy conviction.
    
    Return strict JSON matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: boardSchema,
      temperature: 0.8
    }
  });

  if (!response.text) throw new Error("No response from Gemini");
  const parsed = JSON.parse(response.text) as OptimizedBoard;
  parsed.personalization = p;
  return parsed;
};
