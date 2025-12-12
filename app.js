// ===================================
// MARKETING AGENCY COMMAND CENTRE
// Application Logic - Updated for Sidebar Nav & Full Page Views
// ===================================

// ===================================
// DATA MANAGEMENT
// ===================================

// Initialize sample data
const sampleClients = [
    {
        id: 1,
        name: "TechFlow Solutions",
        industry: "Technology",
        platforms: ["YouTube", "Instagram", "TikTok"],
        frequency: "weekly",
        competitors: [
            { name: "Competitor A", url: "https://youtube.com/competitorA" },
            { name: "Competitor B", url: "https://instagram.com/competitorB" }
        ],
        competitorStats: {
            "Competitor A": { likes: 45200, shares: 3400, comments: 1200, engagement: 8.5 },
            "Competitor B": { likes: 38900, shares: 2800, comments: 980, engagement: 7.2 }
        },
        analysis: {
            hooks: "Competitor A uses strong emotional triggers in opening 3 seconds. 'Are you tired of...' pattern performs 40% better. Competitor B leverages trending audio with 2.3M uses. Testing shows that dramatic reveals in the first 2 seconds increase retention by 65%. Emotional storytelling combined with trending sounds creates viral potential.",
            transcripts: "Key phrases: 'game-changing', 'revolutionary', 'transform your business'. Average video length: 45 seconds. Call-to-action placement: 38-second mark. Successful videos maintain 80% retention through first 15 seconds. Power words like 'secret', 'proven', and 'guaranteed' show 23% higher engagement.",
            captions: "Emoji usage: 3-5 per caption. Hashtag strategy: 8-12 hashtags, mix of trending and niche. Question-based captions drive 35% more engagement. Captions with clear value propositions outperform generic ones by 42%. Best performing format: Hook question + value statement + CTA.",
            strategy: "Focus on short-form content (30-60s). Leverage trending audio within first 24 hours. Post timing: Tuesday-Thursday, 6-8 PM. Increase emotional storytelling. A/B test CTAs at 30s vs 45s mark. Implement series-based content to build audience anticipation. Cross-platform repurposing with platform-specific optimizations. Weekly content calendar with 3 educational, 2 entertaining, 2 promotional posts."
        },
        reports: {
            thisWeek: {
                leads: { YouTube: 45, Instagram: 67, TikTok: 89, total: 201 },
                engagement: { YouTube: 12500, Instagram: 18900, TikTok: 23400, total: 54800 }
            },
            lastWeek: {
                leads: { YouTube: 38, Instagram: 52, TikTok: 75, total: 165 },
                engagement: { YouTube: 10200, Instagram: 15600, TikTok: 19800, total: 45600 }
            },
            thisMonth: {
                leads: { YouTube: 182, Instagram: 245, TikTok: 334, total: 761 },
                engagement: { YouTube: 48900, Instagram: 72300, TikTok: 89600, total: 210800 }
            },
            lastMonth: {
                leads: { YouTube: 156, Instagram: 198, TikTok: 287, total: 641 },
                engagement: { YouTube: 42100, Instagram: 61200, TikTok: 76400, total: 179700 }
            }
        }
    },
    {
        id: 2,
        name: "HealthFirst Wellness",
        industry: "Healthcare",
        platforms: ["Facebook", "Instagram", "YouTube"],
        frequency: "biweekly",
        competitors: [
            { name: "WellnessHub", url: "https://facebook.com/wellnesshub" }
        ],
        competitorStats: {
            "WellnessHub": { likes: 52300, shares: 4100, comments: 1450, engagement: 9.2 }
        },
        analysis: {
            hooks: "Educational hooks perform best: 'Did you know...' and 'The truth about...'. Before/after transformations drive 60% more engagement. Expert credibility statements in first 5 seconds build trust. Health myth-busting content generates 3x more shares than standard tips.",
            transcripts: "Focus on health tips, myth-busting, and expert interviews. Average length: 2-3 minutes. Strong emphasis on credibility and sources. Structured format: Problem → Solution → Evidence → Action steps. Medical terminology balanced with accessible language shows 55% better comprehension.",
            captions: "Educational tone with actionable tips. Bullet points increase readability by 45%. Health-related hashtags + local tags perform best. Numbered lists ('5 Ways to...') drive 38% more saves. Disclaimer text builds trust and authority.",
            strategy: "Develop educational content series. Partner with health professionals for credibility. User testimonials and case studies. Post schedule: Monday/Wednesday/Friday mornings. Create downloadable guides to capture leads. Weekly live Q&A sessions. Monthly health challenges to build community engagement."
        },
        reports: {
            thisWeek: {
                leads: { Facebook: 34, Instagram: 56, YouTube: 28, total: 118 },
                engagement: { Facebook: 15600, Instagram: 21300, YouTube: 9800, total: 46700 }
            },
            lastWeek: {
                leads: { Facebook: 29, Instagram: 48, YouTube: 23, total: 100 },
                engagement: { Facebook: 13200, Instagram: 18100, YouTube: 8400, total: 39700 }
            },
            thisMonth: {
                leads: { Facebook: 128, Instagram: 209, YouTube: 98, total: 435 },
                engagement: { Facebook: 58900, Instagram: 81200, YouTube: 37600, total: 177700 }
            },
            lastMonth: {
                leads: { Facebook: 112, Instagram: 178, YouTube: 87, total: 377 },
                engagement: { Facebook: 51200, Instagram: 69800, YouTube: 32100, total: 153100 }
            }
        }
    },
    {
        id: 3,
        name: "Urban Eats Restaurant",
        industry: "Food & Beverage",
        platforms: ["Instagram", "TikTok", "Facebook"],
        frequency: "weekly",
        competitors: [
            { name: "FoodieSpot", url: "https://instagram.com/foodiespot" },
            { name: "TastyBites", url: "https://tiktok.com/@tastybites" }
        ],
        competitorStats: {
            "FoodieSpot": { likes: 67800, shares: 5200, comments: 2100, engagement: 11.3 },
            "TastyBites": { likes: 89400, shares: 7800, comments: 3200, engagement: 13.8 }
        },
        analysis: {
            hooks: "Food reveal videos with dramatic plating. ASMR cooking sounds increase watch time by 55%. Behind-the-scenes kitchen content drives authenticity. Close-up shots of sizzling/pouring generate 70% more engagement. Chef personality showcases build loyal following.",
            transcripts: "Recipe reveals, chef tips, and food challenges. Short, snappy content (15-30s). Trending sounds crucial for discovery. Step-by-step cooking tutorials perform well on YouTube. Quick tips format dominates TikTok. Story-driven content about ingredient sourcing builds brand narrative.",
            captions: "Mouth-watering descriptions with sensory words. Location tags essential. Food emojis and call-to-action for reservations. Menu item highlights with pricing drive direct bookings. User-generated content reposts with credit increase community engagement by 45%.",
            strategy: "Daily Instagram Stories with polls and questions. TikTok challenges and duets. User-generated content campaigns. Peak posting: 11 AM-1 PM and 6-8 PM. Monthly special menu reveals. Collaboration with food influencers. Behind-the-scenes content series. Weekly chef's special features with limited-time offers."
        },
        reports: {
            thisWeek: {
                leads: { Instagram: 92, TikTok: 134, Facebook: 45, total: 271 },
                engagement: { Instagram: 34500, TikTok: 45600, Facebook: 12300, total: 92400 }
            },
            lastWeek: {
                leads: { Instagram: 78, TikTok: 112, Facebook: 38, total: 228 },
                engagement: { Instagram: 29200, TikTok: 38900, Facebook: 10500, total: 78600 }
            },
            thisMonth: {
                leads: { Instagram: 342, TikTok: 498, Facebook: 167, total: 1007 },
                engagement: { Instagram: 128700, TikTok: 167800, Facebook: 45600, total: 342100 }
            },
            lastMonth: {
                leads: { Instagram: 298, TikTok: 423, Facebook: 145, total: 866 },
                engagement: { Instagram: 112300, TikTok: 143200, Facebook: 39800, total: 295300 }
            }
        }
    }
];

// Load clients from localStorage or use sample data
let clients = JSON.parse(localStorage.getItem('clients')) || sampleClients;

// Save clients to localStorage
function saveClients() {
    localStorage.setItem('clients', JSON.stringify(clients));
}

// ===================================
// CAMPAIGN REPORT TEMPLATES
// ===================================

const campaignTemplates = {
    Technology: [
        {
            competitorStats: {
                "Tech Leader A": { likes: 52300, shares: 4200, comments: 1580, engagement: 9.8 },
                "Innovation Hub": { likes: 48700, shares: 3900, comments: 1420, engagement: 8.9 }
            },
            analysis: {
                hooks: "Problem-solution hooks dominate: 'Struggling with...' followed by immediate solution preview. Tech demos in first 3 seconds boost retention by 72%. Comparison videos ('Old way vs New way') generate 85% more shares. Authority-building through certifications shown early increases trust by 40%.",
                transcripts: "Technical jargon balanced with simple explanations. Average video length: 60-90 seconds. Feature highlights with real-world applications. Power phrases: 'cutting-edge', 'seamless integration', 'enterprise-grade'. Tutorial-style content maintains 85% watch time. Case study mentions increase credibility by 50%.",
                captions: "Tech-focused hashtags mixed with benefit-driven tags. Code snippets and technical specs in captions drive developer engagement up 60%. Question format: 'Ready to scale?' performs 45% better. Link-in-bio CTAs with free trial mentions convert 38% higher.",
                strategy: "Launch product demo series on YouTube. Create TikTok quick tips (15-30s) for viral reach. LinkedIn thought leadership posts 3x/week. Webinar promotions on Instagram Stories. Developer community engagement through GitHub integrations. Weekly tech news commentary. Partner with tech influencers for product reviews."
            }
        },
        {
            competitorStats: {
                "Digital Innovators": { likes: 61200, shares: 5100, comments: 1890, engagement: 10.5 },
                "Tech Trends": { likes: 44800, shares: 3600, comments: 1250, engagement: 8.2 }
            },
            analysis: {
                hooks: "Data-driven hooks with statistics: '87% of businesses fail because...' create urgency. Screen recordings with voiceover increase engagement by 68%. Behind-the-code content humanizes brand. Live coding sessions generate 3x more comments than standard posts.",
                transcripts: "Focus on transformation stories and ROI metrics. Testimonial integration every 30 seconds. Technical deep-dives for YouTube (5-10 min). Quick wins and productivity hacks for TikTok. Industry trend analysis positions as thought leader. Comparison content drives 55% more engagement.",
                captions: "Emoji usage: 2-4 tech-related icons. Hashtag mix: #TechTips #Innovation #SaaS #Productivity. Numbered lists ('3 Ways to...') increase saves by 42%. Clear value proposition in first line. CTA placement: mid-caption for better visibility.",
                strategy: "AI-powered content calendar optimized for each platform. YouTube: Weekly deep-dive tutorials. Instagram: Daily tips + Reels. TikTok: Trending audio with tech twists. Twitter/X: Real-time tech commentary. Monthly virtual events. Influencer collaborations in tech space. User-generated content campaigns."
            }
        },
        {
            competitorStats: {
                "CodeMasters": { likes: 55900, shares: 4700, comments: 1650, engagement: 9.4 },
                "StartupHub": { likes: 49300, shares: 4100, comments: 1380, engagement: 8.7 }
            },
            analysis: {
                hooks: "Challenge-based hooks: 'Can you solve this in 60 seconds?' drive 90% completion rates. Product teasers with countdown timers create FOMO. Customer success stories as opening hooks build immediate credibility. Controversial tech opinions spark 2x more engagement.",
                transcripts: "Storytelling approach: Problem → Agitation → Solution. Customer quotes integrated naturally. Feature announcements with benefit focus. Industry insights and predictions. How-to content structured in clear steps. Competitive advantage messaging without direct competitor mentions.",
                captions: "Professional yet conversational tone. Technical accuracy with accessibility. Hashtags: 10-15 mix of broad and niche. Tag relevant tech communities and partners. Questions that prompt discussion. Clear next steps in every caption. Link placement optimized for platform.",
                strategy: "Multi-platform content repurposing: Long-form YouTube → Short clips for TikTok/Reels → Quote graphics for LinkedIn. Weekly newsletter integration. Podcast sponsorships in tech space. Community building through Discord/Slack. Monthly AMAs. Strategic partnerships with complementary tools. Retargeting campaigns based on engagement."
            }
        }
    ],
    Healthcare: [
        {
            competitorStats: {
                "HealthPro Network": { likes: 58400, shares: 5300, comments: 2100, engagement: 11.2 },
                "Wellness Experts": { likes: 51200, shares: 4600, comments: 1850, engagement: 9.8 }
            },
            analysis: {
                hooks: "Myth-busting hooks: 'Everything you know about X is wrong' generate 75% more engagement. Patient transformation stories in first 5 seconds build emotional connection. Expert credentials displayed early increase trust by 65%. Health statistics create urgency and shareability.",
                transcripts: "Evidence-based content with source citations. Patient testimonials (with permission) drive authenticity. Medical terminology explained in layman's terms. Structured format: Symptom → Diagnosis → Treatment → Prevention. Disclaimer integration maintains compliance while building trust.",
                captions: "Educational tone with empathy. Health hashtags + location tags for local reach. Numbered wellness tips ('5 Signs of...') save rate up 50%. Disclaimer text in every health-related post. Emoji usage: 1-3 relevant health icons. CTA: 'Book consultation' or 'Learn more'.",
                strategy: "Educational content series on common health concerns. Weekly live Q&A with health professionals. Patient success story features (monthly). Seasonal health tips aligned with current concerns. Collaboration with health influencers and practitioners. Instagram: Before/after transformations. YouTube: Detailed health guides. TikTok: Quick health myths debunked."
            }
        },
        {
            competitorStats: {
                "MedicalInsights": { likes: 62700, shares: 5800, comments: 2350, engagement: 11.8 },
                "HealthGuide": { likes: 47900, shares: 4200, comments: 1690, engagement: 9.3 }
            },
            analysis: {
                hooks: "Question-based hooks: 'Are you experiencing these symptoms?' drive 80% watch-through. Day-in-the-life content humanizes healthcare providers. Preventive care tips position as proactive partner. Emergency signs content gets 3x more shares for public health value.",
                transcripts: "Conversational yet professional tone. Real patient scenarios (anonymized) create relatability. Step-by-step health guides. Holistic approach: physical + mental + nutritional health. Expert interviews add credibility. Seasonal content (flu season, allergy season) shows timeliness.",
                captions: "Compassionate and informative language. Health-related hashtags with community tags. Bullet points for easy scanning. Call-to-action focused on wellness journey. Testimonial quotes in captions. Location-specific health resources mentioned. Clear booking/contact information.",
                strategy: "Content pillars: Prevention, Treatment, Wellness, Education. Monday: Myth-busting. Wednesday: Expert tips. Friday: Patient stories. Monthly health challenges for community engagement. Webinar series on health topics. Partnership with local health organizations. Email newsletter with exclusive health content. Retargeting ads for consultation bookings."
            }
        },
        {
            competitorStats: {
                "WellnessWarriors": { likes: 54300, shares: 4900, comments: 1980, engagement: 10.4 },
                "HealthFirst": { likes: 49800, shares: 4400, comments: 1750, engagement: 9.6 }
            },
            analysis: {
                hooks: "Relatable health struggles: 'Tired of feeling tired?' resonate deeply. Scientific breakthroughs presented accessibly. Community-focused messaging: 'Join thousands who...' builds belonging. Urgency without fear-mongering: 'Early detection saves lives' approach.",
                transcripts: "Patient-centric language throughout. Success metrics and outcomes highlighted. Holistic health approach appeals to wellness-focused audience. FAQ-style content addresses common concerns. Expert credentials woven naturally into content. Empowerment messaging over fear-based tactics.",
                captions: "Warm, supportive tone. Health journey language. Hashtag strategy: #HealthyLiving #Wellness #PreventiveCare. User-generated content encouraged with branded hashtag. Clear value in every post. Multiple CTAs tested: 'Schedule', 'Learn', 'Download guide'. Engagement prompts: 'Share your experience'.",
                strategy: "Omnichannel approach: Social media + Blog + Email + SMS reminders. Instagram: Daily wellness tips + Stories for engagement. YouTube: Long-form educational content. Facebook: Community building and support groups. TikTok: Quick health hacks. Monthly virtual health fairs. Influencer partnerships with health advocates. Seasonal campaigns aligned with health awareness months."
            }
        }
    ],
    "Food & Beverage": [
        {
            competitorStats: {
                "Culinary Creators": { likes: 78900, shares: 7200, comments: 3100, engagement: 14.2 },
                "Foodie Central": { likes: 71300, shares: 6500, comments: 2850, engagement: 13.1 }
            },
            analysis: {
                hooks: "Food reveal with dramatic plating: 'Wait for it...' hooks drive 88% completion. ASMR cooking sounds (sizzling, chopping) increase watch time by 65%. Behind-the-scenes kitchen chaos creates authenticity. Chef personality showcases build loyal following and 70% more engagement.",
                transcripts: "Sensory language: 'crispy', 'tender', 'aromatic'. Recipe secrets revealed create value. Quick tips format dominates short-form. Story-driven content about ingredient sourcing. Chef interviews and cooking challenges. Trending sounds crucial for TikTok discovery. Food science explanations add educational value.",
                captions: "Mouth-watering descriptions with sensory words. Location tags essential for local discovery. Food emojis (3-5 per caption). Menu highlights with pricing drive reservations. User-generated content reposts increase community engagement by 55%. Hashtags: #FoodPorn #Foodie #LocalEats.",
                strategy: "Mechanic: Every content piece → offer → immediate booking/order. Execution: 10–15 short-form videos per week. One style only: “Here is the dish, here is the taste, here is the offer.” Every video caption ends with: “DM ‘MENU’ for today’s deal.” Automated DM workflow (WhatsApp/Instagram): send menu, take order, push reservation. Why it works: F&B is impulse-driven. People convert when they see food + convenience + a reason to order today. KPIs: Click-to-DM rate, menu requests, reservations/orders per post, average ticket. Risk: If menu pricing is weak or delivery wait is long, conversions collapse."
            }
        },
        {
            competitorStats: {
                "TasteMakers": { likes: 82400, shares: 7800, comments: 3350, engagement: 14.8 },
                "GourmetGuide": { likes: 68700, shares: 6200, comments: 2680, engagement: 12.7 }
            },
            analysis: {
                hooks: "Time-lapse cooking videos mesmerize viewers. 'Secret ingredient' reveals create curiosity. Customer reactions to dishes build social proof. Seasonal menu teasers generate anticipation. Food challenges and competitions drive participation.",
                transcripts: "Recipe storytelling: origin, inspiration, technique. Customer testimonials integrated naturally. Cooking tips and tricks shared generously. Ingredient spotlight series. Chef's personal food journey. Sustainability and local sourcing emphasized. Food pairing suggestions add value.",
                captions: "Descriptive yet concise. Call-to-action: 'Reserve your table', 'Order now', 'Tag a friend'. Hashtag mix: trending food tags + location + cuisine type. Questions to drive engagement: 'What's your favorite?'. Emoji usage: food-related, 4-6 per caption. Menu item features with mouth-watering descriptions.",
                strategy: "Mechanic: Prove quality relentlessly. Turn ingredients and process into content. Execution: Weekly “ingredient story”: origin, supplier, why chosen. Behind-the-scenes reels: prep, cooking technique, strict hygiene, chef talk. “Taste test” UGC: 1–2 customers reviewing dish in 20 seconds, filmed on phone. Why it works: F&B trust is built visually. Showing production defeats competitor noise and justifies pricing. KPIs: Repeat customers, average order value, % premium product sales, UGC volume. Risk: If ingredients or quality are inconsistent, audience will detect the mismatch."
            }
        },
        {
            competitorStats: {
                "FlavorExplorers": { likes: 75600, shares: 6900, comments: 2950, engagement: 13.6 },
                "DineDiscover": { likes: 70100, shares: 6400, comments: 2720, engagement: 12.9 }
            },
            analysis: {
                hooks: "Close-up shots of sizzling and pouring generate 75% more engagement. 'You've never tasted X like this' creates intrigue. Customer surprise reactions are highly shareable. Limited-time offers with countdown create FOMO. Chef's table exclusive content builds premium perception.",
                transcripts: "Passionate food language throughout. Cultural food stories add depth. Cooking technique explanations. Ingredient quality emphasis. Farm-to-table narrative. Customer experience highlights. Event and catering showcases. Seasonal menu transitions.",
                captions: "Evocative food descriptions. Strong CTAs for reservations and orders. Location and cuisine hashtags optimized. Tag suppliers and partners for cross-promotion. User photos reposted with credit. Questions and polls in captions. Special offers clearly communicated. Emoji strategy: appetizing visuals.",
                strategy: "Mechanic: Become the local influencer, not a brand posting food pics. Execution: Collaborate with 10–20 nearby creators or micro-influencers monthly. Host challenges: 'Finish this burger', 'Top 3 latte art votes this week.' Run community hooks: student discounts, date-night deals, birthday perks. Why it works: Local F&B scales via community networks, not national branding. KPIs: Footfall per week, user-generated posts, influencer ROI, reservation volume. Risk: Execution must stay consistent. One-off collabs don't build dominance."
            }
        }
    ],
    General: [
        {
            competitorStats: {
                "Market Leaders": { likes: 64200, shares: 5400, comments: 2100, engagement: 10.8 },
                "Brand Innovators": { likes: 57800, shares: 4900, comments: 1850, engagement: 9.7 }
            },
            analysis: {
                hooks: "Value-driven hooks: 'Save time and money with...' resonate across industries. Customer success stories create immediate credibility. Problem-solution format in first 5 seconds. Behind-the-scenes content humanizes brand. Trending topics with brand twist increase discoverability.",
                transcripts: "Clear value proposition throughout. Customer testimonials integrated naturally. Feature-benefit messaging. Industry insights position as expert. How-to content provides value. Storytelling approach engages emotionally. Call-to-action placement optimized for platform.",
                captions: "Professional yet approachable tone. Industry-specific hashtags mixed with broad reach tags. Questions to drive engagement. Clear CTAs. Emoji usage: 2-4 relevant to industry. Value statement in first line. Link placement strategic for platform.",
                strategy: "Platform-specific content strategy. Instagram: Visual storytelling + Reels. Facebook: Community building + Events. LinkedIn: Thought leadership. TikTok: Trending + Educational. YouTube: Long-form value content. Influencer partnerships in niche. User-generated content campaigns. Email marketing integration. Retargeting based on engagement."
            }
        }
    ]
};

// ===================================
// NAVIGATION
// ===================================

const navButtons = document.querySelectorAll('.sidebar-nav-btn');
const sections = document.querySelectorAll('.section');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetSection = btn.dataset.section;

        // Update active nav button
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active section
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetSection) {
                section.classList.add('active');
            }
        });

        // Refresh data when switching sections
        if (targetSection === 'dashboard') {
            updateDashboard();
        } else if (targetSection === 'campaign-builder') {
            showCampaignClientList();
        } else if (targetSection === 'client-reports') {
            showReportClientList();
        }
    });
});

// ===================================
// DASHBOARD
// ===================================

function updateDashboard() {
    const totalClients = clients.length;
    const activeCampaigns = clients.filter(c => c.platforms && c.platforms.length > 0).length;

    // Calculate average weekly engagement change
    let totalEngagementChange = 0;
    let validClients = 0;

    clients.forEach(client => {
        if (client.reports && client.reports.thisWeek && client.reports.lastWeek) {
            const thisWeek = client.reports.thisWeek.engagement.total || 0;
            const lastWeek = client.reports.lastWeek.engagement.total || 0;

            // Only calculate if lastWeek is not zero to avoid division by zero
            if (lastWeek > 0) {
                const change = ((thisWeek - lastWeek) / lastWeek) * 100;
                if (isFinite(change)) {
                    totalEngagementChange += change;
                    validClients++;
                }
            }
        }
    });

    const avgEngagementChange = validClients > 0 ? (totalEngagementChange / validClients).toFixed(1) : 0;

    // Update DOM
    document.getElementById('totalClients').textContent = totalClients;
    document.getElementById('activeCampaigns').textContent = activeCampaigns;
    document.getElementById('weeklyEngagement').textContent = `${Math.abs(avgEngagementChange)}%`;

    // Update engagement change indicator
    const engagementChangeEl = document.getElementById('engagementChange');

    if (avgEngagementChange >= 0) {
        engagementChangeEl.classList.remove('negative');
        engagementChangeEl.classList.add('positive');
        engagementChangeEl.innerHTML = `
            <svg fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
            </svg>
            <span>↑ ${avgEngagementChange}% vs last week</span>
        `;
    } else {
        engagementChangeEl.classList.remove('positive');
        engagementChangeEl.classList.add('negative');
        engagementChangeEl.innerHTML = `
            <svg fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
            </svg>
            <span>↓ ${Math.abs(avgEngagementChange)}% vs last week</span>
        `;
    }

    // Animate numbers
    animateValue('totalClients', 0, totalClients, 1000);
    animateValue('activeCampaigns', 0, activeCampaigns, 1000);
}

function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// ===================================
// CAMPAIGN BUILDER
// ===================================

function showCampaignClientList() {
    document.getElementById('campaignClientListView').classList.remove('hidden');
    document.getElementById('campaignClientDetail').classList.add('hidden');
    renderCampaignClientGrid();
}

function renderCampaignClientGrid() {
    const gridEl = document.getElementById('campaignClientList');

    if (clients.length === 0) {
        gridEl.innerHTML = `
            <div class="empty-state">
                <p>No clients yet. Click "Add New Client" to get started.</p>
            </div>
        `;
        return;
    }

    gridEl.innerHTML = clients.map(client => `
        <div class="client-card" data-client-id="${client.id}">
            <div class="client-card-header">
                <div class="client-name">${client.name}</div>
                <div class="client-industry">${client.industry}</div>
            </div>
            <div class="client-card-body">
                <div class="client-platforms">
                    ${client.platforms.map(p => `<span class="platform-badge">${p}</span>`).join('')}
                </div>
                <div class="client-frequency">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
                    </svg>
                    ${capitalizeFirst(client.frequency)} campaigns
                </div>
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.client-card').forEach(card => {
        card.addEventListener('click', () => {
            const clientId = parseInt(card.dataset.clientId);
            showCampaignClientDetail(clientId);
        });
    });
}

function showCampaignClientDetail(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) return;

    document.getElementById('campaignClientListView').classList.add('hidden');
    document.getElementById('campaignClientDetail').classList.remove('hidden');

    const detailEl = document.getElementById('campaignClientDetail');

    detailEl.innerHTML = `
        <button class="back-button" onclick="showCampaignClientList()">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd"/>
            </svg>
            Back to Clients
        </button>
        
        <div class="client-detail-header">
            <div>
                <h2 class="client-detail-title">${client.name}</h2>
                <div class="client-detail-meta">
                    <span class="meta-item">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm3 1h6v4H7V5zm6 6H7v2h6v-2z" clip-rule="evenodd"/>
                        </svg>
                        ${client.industry}
                    </span>
                    <span class="meta-item">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
                            <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
                        </svg>
                        ${client.platforms.join(', ')}
                    </span>
                    <span class="meta-item">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
                        </svg>
                        ${capitalizeFirst(client.frequency)}
                    </span>
                </div>
            </div>
            <button class="btn btn-primary" onclick="runCampaign(${client.id})" id="runCampaignBtn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
                </svg>
                Run Campaign Now
            </button>
        </div>
        
        <div class="period-selector">
            <button class="period-btn active" data-period="thisWeek">This Week</button>
            <button class="period-btn" data-period="lastWeek">Last Week</button>
            <button class="period-btn" data-period="thisMonth">This Month</button>
            <button class="period-btn" data-period="lastMonth">Last Month</button>
        </div>
        
        <div class="tabs">
            <button class="tab-btn active" data-tab="competitors">Competitor Analysis</button>
            <button class="tab-btn" data-tab="analysis">Content Analysis</button>
            <button class="tab-btn" data-tab="strategy">Strategy Report</button>
        </div>
        
        <div class="tab-content active" id="competitors-tab">
            ${renderCompetitorStats(client, 'thisWeek')}
        </div>
        
        <div class="tab-content" id="analysis-tab">
            ${renderAnalysis(client, 'thisWeek')}
        </div>
        
        <div class="tab-content" id="strategy-tab">
            ${renderStrategy(client, 'thisWeek')}
        </div>
    `;

    // Add period selector handlers
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedCampaignPeriod = btn.dataset.period;

            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update the active tab content with new period
            const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
            if (activeTab === 'competitors') {
                document.getElementById('competitors-tab').innerHTML = renderCompetitorStats(client, selectedCampaignPeriod);
            } else if (activeTab === 'analysis') {
                document.getElementById('analysis-tab').innerHTML = renderAnalysis(client, selectedCampaignPeriod);
            } else if (activeTab === 'strategy') {
                document.getElementById('strategy-tab').innerHTML = renderStrategy(client, selectedCampaignPeriod);
            }
        });
    });

    // Add tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;

            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tab}-tab`).classList.add('active');
        });
    });
}

function renderCompetitorStats(client, period = 'thisWeek') {
    if (!client.competitorStats || Object.keys(client.competitorStats).length === 0) {
        return '<p>No competitor data available.</p>';
    }

    const periodLabels = {
        thisWeek: 'This Week',
        lastWeek: 'Last Week',
        thisMonth: 'This Month',
        lastMonth: 'Last Month'
    };

    return `
        <h4>Competitor Engagement Metrics - ${periodLabels[period]}</h4>
        <div class="metrics-grid">
            ${Object.entries(client.competitorStats).map(([name, stats]) => `
                <div class="metric-card">
                    <div class="metric-label">${name}</div>
                    <div class="metric-value">${formatNumber(stats.likes)}</div>
                    <div class="metric-platform">Likes</div>
                </div>
                <div class="metric-card">
                    <div class="metric-label">${name}</div>
                    <div class="metric-value">${formatNumber(stats.shares)}</div>
                    <div class="metric-platform">Shares</div>
                </div>
                <div class="metric-card">
                    <div class="metric-label">${name}</div>
                    <div class="metric-value">${formatNumber(stats.comments)}</div>
                    <div class="metric-platform">Comments</div>
                </div>
                <div class="metric-card">
                    <div class="metric-label">${name}</div>
                    <div class="metric-value">${stats.engagement}%</div>
                    <div class="metric-platform">Engagement Rate</div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderAnalysis(client, period = 'thisWeek') {
    if (!client.analysis) {
        return '<p>No analysis data available.</p>';
    }

    const periodLabels = {
        thisWeek: 'This Week',
        lastWeek: 'Last Week',
        thisMonth: 'This Month',
        lastMonth: 'Last Month'
    };

    return `
        <div class="analysis-section">
            <h4 style="color: var(--text-secondary); margin-bottom: var(--spacing-md);">Suggestions based on competitors - ${periodLabels[period]}</h4>
            
            <div class="analysis-card">
                <h4>🎯 Hook Suggestions</h4>
                <div class="analysis-content">
                    <p>${client.analysis.hooks}</p>
                </div>
            </div>
            
            <div class="analysis-card">
                <h4>📝 Transcript Suggestions</h4>
                <div class="analysis-content">
                    <p>${client.analysis.transcripts}</p>
                </div>
            </div>
            
            <div class="analysis-card">
                <h4>💬 Caption Suggestions</h4>
                <div class="analysis-content">
                    <p>${client.analysis.captions}</p>
                </div>
            </div>
        </div>
    `;
}

function renderStrategy(client, period = 'thisWeek') {
    if (!client.analysis || !client.analysis.strategy) {
        return '<p>No strategy report available.</p>';
    }

    const periodLabels = {
        thisWeek: 'This Week',
        lastWeek: 'Last Week',
        thisMonth: 'This Month',
        lastMonth: 'Last Month'
    };

    return `
        <div class="analysis-card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
                <h4 style="margin: 0;">📊 Detailed Strategy Report - ${periodLabels[period]}</h4>
                <button class="btn btn-secondary" onclick="downloadStrategyPDF(${client.id}, '${periodLabels[period]}')" style="display: flex; align-items: center; gap: 8px;">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"/>
                    </svg>
                    Download PDF
                </button>
            </div>
            <div class="analysis-content">
                <p>${client.analysis.strategy}</p>
            </div>
        </div>
    `;
}

// ===================================
// CAMPAIGN GENERATION
// ===================================

function runCampaign(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client) return;

    // Show custom confirmation modal
    showConfirmationModal(client.name, () => {
        // User confirmed - proceed with campaign generation

        // Show loading screen
        showLoadingScreen();

        // Simulate campaign generation (2.5 seconds)
        setTimeout(() => {
            // Generate new campaign report
            const newReport = generateCampaignReport(client);

            // Update client data
            client.competitorStats = newReport.competitorStats;
            client.analysis = newReport.analysis;

            // Save to localStorage
            saveClients();

            // Hide loading screen
            hideLoadingScreen();

            // Show success message
            showSuccessMessage();

            // Refresh the detail view after a brief delay
            setTimeout(() => {
                showCampaignClientDetail(clientId);
            }, 1500);
        }, 2500);
    });
}

function showConfirmationModal(clientName, onConfirm) {
    const modalHTML = `
        <div id="confirmModal" class="modal active">
            <div class="modal-content confirmation-modal">
                <div class="modal-header">
                    <h3>Run New Campaign?</h3>
                </div>
                <div class="modal-body">
                    <p>Are you sure you want to run a new campaign for <strong>${clientName}</strong>?</p>
                    <p class="text-secondary">This will generate fresh AI-powered analysis and competitor insights.</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeConfirmationModal()">Cancel</button>
                    <button class="btn btn-primary" id="confirmCampaignBtn">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        Continue
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add event listener to confirm button
    document.getElementById('confirmCampaignBtn').addEventListener('click', () => {
        closeConfirmationModal();
        onConfirm();
    });
}

function closeConfirmationModal() {
    const modal = document.getElementById('confirmModal');
    if (modal) {
        modal.remove();
    }
}

function generateCampaignReport(client) {
    // Get templates for client's industry
    let templates = campaignTemplates[client.industry];

    // Fallback to General if industry not found
    if (!templates || templates.length === 0) {
        templates = campaignTemplates.General;
    }

    // Select random template
    const randomIndex = Math.floor(Math.random() * templates.length);
    return templates[randomIndex];
}

function showLoadingScreen() {
    const loadingHTML = `
        <div id="loadingOverlay" class="loading-overlay">
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <h3 class="loading-title">Generating Campaign Analysis...</h3>
                <p class="loading-text">AI is analyzing competitor data and creating your custom strategy</p>
                <div class="loading-progress">
                    <div class="loading-progress-bar"></div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', loadingHTML);

    // Animate progress bar
    setTimeout(() => {
        const progressBar = document.querySelector('.loading-progress-bar');
        if (progressBar) {
            progressBar.style.width = '100%';
        }
    }, 100);
}

function hideLoadingScreen() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 300);
    }
}

function showSuccessMessage() {
    const successHTML = `
        <div id="successMessage" class="success-message">
            <div class="success-content">
                <svg class="success-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <h3>New Campaign Created!</h3>
                <p>Fresh analysis and insights are ready</p>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', successHTML);

    // Auto-remove after 1.5 seconds
    setTimeout(() => {
        const message = document.getElementById('successMessage');
        if (message) {
            message.classList.add('fade-out');
            setTimeout(() => message.remove(), 300);
        }
    }, 1500);
}

// ===================================
// CLIENT REPORTS
// ===================================

let selectedPeriod = 'thisWeek';
let selectedCampaignPeriod = 'thisWeek';

function showReportClientList() {
    document.getElementById('reportClientListView').classList.remove('hidden');
    document.getElementById('reportClientDetail').classList.add('hidden');
    renderReportClientGrid();
}

function renderReportClientGrid() {
    const gridEl = document.getElementById('reportClientList');

    if (clients.length === 0) {
        gridEl.innerHTML = `
            <div class="empty-state">
                <p>No clients available for reports.</p>
            </div>
        `;
        return;
    }

    gridEl.innerHTML = clients.map(client => `
        <div class="client-card" data-client-id="${client.id}">
            <div class="client-card-header">
                <div class="client-name">${client.name}</div>
                <div class="client-industry">${client.industry}</div>
            </div>
            <div class="client-card-body">
                <div class="client-platforms">
                    ${client.platforms.map(p => `<span class="platform-badge">${p}</span>`).join('')}
                </div>
                <div class="client-frequency">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                    </svg>
                    View Performance Report
                </div>
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('#reportClientList .client-card').forEach(card => {
        card.addEventListener('click', () => {
            const clientId = parseInt(card.dataset.clientId);
            showReportClientDetail(clientId);
        });
    });
}

function showReportClientDetail(clientId) {
    const client = clients.find(c => c.id === clientId);
    if (!client || !client.reports) return;

    document.getElementById('reportClientListView').classList.add('hidden');
    document.getElementById('reportClientDetail').classList.remove('hidden');

    const detailEl = document.getElementById('reportClientDetail');

    detailEl.innerHTML = `
        <button class="back-button" onclick="showReportClientList()">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd"/>
            </svg>
            Back to Clients
        </button>
        
        <div class="client-detail-header">
            <h2 class="client-detail-title">${client.name} - Performance Report</h2>
            <div class="client-detail-meta">
                <span class="meta-item">${client.industry}</span>
            </div>
        </div>
        
        <div class="period-selector">
            <button class="period-btn active" data-period="thisWeek">This Week</button>
            <button class="period-btn" data-period="lastWeek">Last Week</button>
            <button class="period-btn" data-period="thisMonth">This Month</button>
            <button class="period-btn" data-period="lastMonth">Last Month</button>
        </div>
        
        <div id="reportMetrics">
            ${renderReportMetrics(client, 'thisWeek')}
        </div>
        
        ${renderAISummary(client)}
    `;

    // Add period selector handlers
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectedPeriod = btn.dataset.period;

            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.getElementById('reportMetrics').innerHTML = renderReportMetrics(client, selectedPeriod);
        });
    });
}

function renderReportMetrics(client, period) {
    const data = client.reports[period];

    return `
        <h4>Leads by Platform</h4>
        <div class="metrics-grid">
            ${client.platforms.map(platform => `
                <div class="metric-card">
                    <div class="metric-label">${platform}</div>
                    <div class="metric-value">${data.leads[platform] || 0}</div>
                    <div class="metric-platform">Leads</div>
                </div>
            `).join('')}
            <div class="metric-card">
                <div class="metric-label">Total</div>
                <div class="metric-value">${data.leads.total}</div>
                <div class="metric-platform">All Platforms</div>
            </div>
        </div>
        
        <h4 class="mt-lg">Engagement by Platform</h4>
        <div class="metrics-grid">
            ${client.platforms.map(platform => `
                <div class="metric-card">
                    <div class="metric-label">${platform}</div>
                    <div class="metric-value">${formatNumber(data.engagement[platform] || 0)}</div>
                    <div class="metric-platform">Engagement</div>
                </div>
            `).join('')}
            <div class="metric-card">
                <div class="metric-label">Total</div>
                <div class="metric-value">${formatNumber(data.engagement.total)}</div>
                <div class="metric-platform">All Platforms</div>
            </div>
        </div>
    `;
}

function renderAISummary(client) {
    const thisWeek = client.reports.thisWeek;
    const lastWeek = client.reports.lastWeek;

    const leadsChange = ((thisWeek.leads.total - lastWeek.leads.total) / lastWeek.leads.total * 100).toFixed(0);
    const engagementChange = ((thisWeek.engagement.total - lastWeek.engagement.total) / lastWeek.engagement.total * 100).toFixed(0);

    // Find best performing platform
    let bestPlatform = '';
    let bestEngagement = 0;
    client.platforms.forEach(platform => {
        if (thisWeek.engagement[platform] > bestEngagement) {
            bestEngagement = thisWeek.engagement[platform];
            bestPlatform = platform;
        }
    });

    return `
        <div class="ai-summary">
            <div class="ai-summary-header">
                <span class="ai-badge">AI Insights</span>
                <h4>Performance Summary</h4>
            </div>
            <div class="ai-summary-content">
                <p>
                    <strong>This week:</strong> leads ${leadsChange > 0 ? 'up' : 'down'} ${Math.abs(leadsChange)}%, 
                    engagement ${engagementChange > 0 ? 'up' : 'down'} ${Math.abs(engagementChange)}%.
                </p>
                <p>
                    <strong>Best-performing platform:</strong> ${bestPlatform} with ${formatNumber(bestEngagement)} total engagement.
                </p>
                <p>
                    <strong>Suggested action:</strong> ${generateSuggestion(client, bestPlatform, leadsChange, engagementChange)}
                </p>
            </div>
        </div>
    `;
}

function generateSuggestion(client, bestPlatform, leadsChange, engagementChange) {
    if (leadsChange > 10 && engagementChange > 10) {
        return `Excellent performance! Scale up ${bestPlatform} campaigns by 30% to maximize momentum. Consider replicating successful content patterns across other platforms.`;
    } else if (leadsChange < 0 || engagementChange < 0) {
        return `Performance dip detected. Analyze ${bestPlatform} top-performing content and A/B test new hooks. Consider adjusting posting schedule based on audience activity patterns.`;
    } else {
        return `Steady growth observed. Shift 20% budget from underperforming platforms to ${bestPlatform}. Test new content formats to break through current plateau.`;
    }
}

// ===================================
// PDF DOWNLOAD FUNCTIONALITY
// ===================================

function downloadStrategyPDF(clientId, period) {
    const client = clients.find(c => c.id === clientId);
    if (!client || !client.analysis || !client.analysis.strategy) {
        alert('Strategy report not available');
        return;
    }

    // Create PDF content
    const pdfContent = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

                        DETAILED STRATEGY REPORT
                              ${period}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━


CLIENT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Client Name:        ${client.name}
Industry:           ${client.industry}
Platforms:          ${client.platforms.join(', ')}
Campaign Frequency: ${capitalizeFirst(client.frequency)}
Generated:          ${new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })}


STRATEGY REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${client.analysis.strategy}


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                    Generated by Marketing Agency MVP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();

    // Create a blob and download
    const blob = new Blob([pdfContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${client.name.replace(/\s+/g, '_')}_Strategy_Report_${period.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ===================================
// MODAL & FORM HANDLING
// ===================================

const addClientBtn = document.getElementById('addClientBtn');
const modal = document.getElementById('addClientModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const addClientForm = document.getElementById('addClientForm');

addClientBtn.addEventListener('click', () => {
    modal.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    addClientForm.reset();
});

cancelBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    addClientForm.reset();
});

// Close modal on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        addClientForm.reset();
    }
});

// Form submission
addClientForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('clientName').value;
    const industry = document.getElementById('industry').value;
    const platforms = Array.from(document.querySelectorAll('input[name="platform"]:checked')).map(cb => cb.value);
    const frequency = document.querySelector('input[name="frequency"]:checked').value;

    const competitorInputs = document.querySelectorAll('#competitorLinks input[type="url"]');
    const competitors = Array.from(competitorInputs)
        .map(input => input.value)
        .filter(url => url.trim() !== '')
        .map((url, index) => ({ name: `Competitor ${index + 1}`, url }));

    // Create new client
    const newClient = {
        id: Date.now(),
        name,
        industry,
        platforms,
        frequency,
        competitors,
        competitorStats: {},
        analysis: {
            hooks: "Analysis pending - data will be populated after first campaign run.",
            transcripts: "Analysis pending - data will be populated after first campaign run.",
            captions: "Analysis pending - data will be populated after first campaign run.",
            strategy: "Strategy report will be generated after initial data collection."
        },
        reports: generateInitialReports()
    };

    clients.push(newClient);
    saveClients();

    // Close modal and refresh
    modal.classList.remove('active');
    addClientForm.reset();
    updateDashboard();
    showCampaignClientList();
    showReportClientList();
});

function generateInitialReports() {
    const platforms = ['YouTube', 'Facebook', 'Instagram', 'TikTok'];
    const report = {
        thisWeek: { leads: { total: 0 }, engagement: { total: 0 } },
        lastWeek: { leads: { total: 0 }, engagement: { total: 0 } },
        thisMonth: { leads: { total: 0 }, engagement: { total: 0 } },
        lastMonth: { leads: { total: 0 }, engagement: { total: 0 } }
    };

    platforms.forEach(platform => {
        report.thisWeek.leads[platform] = 0;
        report.thisWeek.engagement[platform] = 0;
        report.lastWeek.leads[platform] = 0;
        report.lastWeek.engagement[platform] = 0;
        report.thisMonth.leads[platform] = 0;
        report.thisMonth.engagement[platform] = 0;
        report.lastMonth.leads[platform] = 0;
        report.lastMonth.engagement[platform] = 0;
    });

    return report;
}

// Competitor link management
function addCompetitorLink() {
    const container = document.getElementById('competitorLinks');
    const newLink = document.createElement('div');
    newLink.className = 'competitor-link-item';
    newLink.innerHTML = `
        <input type="url" class="form-input" placeholder="https://example.com/competitor">
        <button type="button" class="btn-remove" onclick="removeCompetitorLink(this)">×</button>
    `;
    container.appendChild(newLink);
}

function removeCompetitorLink(btn) {
    const container = document.getElementById('competitorLinks');
    if (container.children.length > 1) {
        btn.parentElement.remove();
    }
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Save sample data if no data exists
    if (!localStorage.getItem('clients')) {
        saveClients();
    }

    updateDashboard();
    showCampaignClientList();
    showReportClientList();
});
