export interface BrandContact {
  id: string;
  name: string;
  email: string;
  subject: string;
}

export const BRAND_CONTACTS: BrandContact[] = [
  { id: 'fender', name: 'Fender', email: 'artist.relations@fender.com', subject: '45M Views Strong — Fender x Guitar Giveaway Channel Partnership' },
  { id: 'gibson', name: 'Gibson', email: 'artistrelations@gibson.com', subject: 'Putting a Gibson in 45 Million Hands — Partnership Proposal' },
  { id: 'prs', name: 'PRS', email: 'marketing@prsguitars.com', subject: 'PRS Craftsmanship Meets 45M Viewers — Sponsorship Opportunity' },
  { id: 'ibanez', name: 'Ibanez', email: 'marketing@hoshinousa.com', subject: '45M Views — Bringing Ibanez to a New Generation' },
  { id: 'esp', name: 'ESP/LTD', email: 'info@espguitars.com', subject: 'ESP/LTD x 45M Guitar Views — Partnership Pitch' },
  { id: 'taylor', name: 'Taylor', email: 'marketing@taylorguitars.com', subject: 'Taylor Tone for 45 Million Ears — Sponsorship Proposal' },
  { id: 'martin', name: 'Martin', email: 'marketing@martinguitar.com', subject: '190 Years of Martin Heritage Meets 45M Modern Viewers' },
  { id: 'sweetwater', name: 'Sweetwater', email: 'partnerships@sweetwater.com', subject: 'Driving Buyers to Sweetwater — 45M-View Partnership' },
  { id: 'thomann', name: 'Thomann', email: 'affiliate@thomann.de', subject: 'Reach Global Guitarists — Thomann x 45M Views' },
  { id: 'positivegrid', name: 'Positive Grid', email: 'marketing@positivegrid.com', subject: 'Spark Amps in 45 Million Hands — Partnership Pitch' },
  { id: 'boss', name: 'BOSS/Roland', email: 'marketing@roland.com', subject: 'BOSS Pedals Meet 45M YouTube Viewers — Sponsorship' },
  { id: 'neuraldsp', name: 'Neural DSP', email: 'info@neuraldsp.com', subject: 'Neural DSP x 45M Views — Quad Cortex Partnership' },
  { id: 'daddario', name: 'D\'Addario', email: 'artist@daddario.com', subject: 'D\'Addario Strings Across 45M Views — Bundle Sponsorship' },
  { id: 'ernieball', name: 'Ernie Ball', email: 'marketing@ernieball.com', subject: 'Slinky Strings Meet 45M Viewers — Ernie Ball Sponsorship' },
  { id: 'dunlop', name: 'Dunlop', email: 'marketing@jimdunlop.com', subject: 'Dunlop Picks, Pedals & Wahs — 45M-View Partnership' },
];

export const EMAIL_TEMPLATE = `Hi [Brand Name] Team,

I run the Guitar Giveaway Channel on YouTube—we've generated 45 million lifetime views with 326,000 watch hours, and the YouTube algorithm consistently pushes our content to new guitar enthusiasts globally.

I’m reaching out because we’re launching our next major global giveaway campaign and I want to feature [Brand Name] as our headline partner. 

Why [Brand Name] x Guitar Giveaway Channel?
* Massive Reach: 45M+ proven impressions across a global guitar audience.
* Discovery Engine: Our 1,242 views-per-subscriber ratio means we put your gear in front of NEW buyers, not just an echo chamber.
* High Engagement: Our audience is in "Research & Buy" mode, looking for their next piece of gear.

The Proposal:
I'd love to feature a flagship [Brand Name] product as our Grand Prize. In exchange, I will provide:
1. A dedicated cinematic demo/review video (5-10 minutes) showcasing your product's tone and features.
2. High-frequency promotion via YouTube Shorts (our viral engine).
3. Full brand integration across all giveaway entry points and social media.
4. Direct links to your store/website in the pinned comment of every video.

I have a full media kit and performance data ready to share. Would you be open to a 15-minute call this week to discuss a partnership?

Best regards,

Darren Smith
Founder, Guitar Giveaway Channel
https://www.youtube.com/channel/UCPNxlY1ts7j9VOOzKFel13Q
[Your Phone Number]`;
