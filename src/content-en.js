// English text of the info pages (src/legal.js) and articles (src/articles.js),
// shown on the /en pages. Same block format and keys; anything missing here
// falls back to the Arabic. Keep facts in step with the Arabic versions.

export const INFO_PAGES_EN = {
  sell: {
    title: "Sell your car for free in the UAE",
    short: "Sell your car",
    description: "Sell your used car in the UAE for free on CarsUAE: post your ad with photos and price in a minute, and buyers contact you directly on WhatsApp or by phone.",
    body: [
      ["p", "Want to sell your car? On CarsUAE you post your ad for free in a minute, and buyers contact you directly, with no middleman and no commission."],
      ["cta", { text: "Ready? Post your ad now, for free.", href: "#sell", label: "Sell your car" }],

      ["h2", "Why sell on CarsUAE?"],
      ["ul", [
        "Completely free: no listing fee and no commission on the sale.",
        "Direct contact: buyers message you on WhatsApp or call you straight from the ad.",
        "Your ad reaches more people: we may also share it on CarsUAE's Instagram, TikTok and Facebook accounts.",
        "Your ad shows up on Google: every car gets its own page with photos and specs.",
        "You stay in control: change the price, mark it «Sold», or delete it at any time.",
      ]],

      ["h2", "How to post your ad in 4 steps"],
      ["ol", [
        "Sign in with your email or Google account.",
        "Tap «Sell your car», choose the make, model and year, and enter the mileage, price, emirate and specs.",
        "Add photos of the car (up to 8). The site automatically checks that the photos show a car.",
        "Enter your phone number and tap publish. Your ad goes live straight away.",
      ]],

      ["h2", "Tips to sell faster"],
      ["ul", [
        "Photograph the car clean and in daylight: front, back, both sides, the interior, and the dashboard with the engine running so the mileage shows.",
        "Set a price close to the market. Look at similar cars on the site before you decide.",
        "If the price is negotiable, turn on the «Negotiable» option. It brings more enquiries.",
        "Describe the car honestly: service history, any accidents, and anything that has been changed. Honesty saves you time with buyers who aren't serious.",
        "Reply to messages quickly. The first hours after posting matter most.",
      ]],
      ["tip", "If you lower the price after posting, the site shows buyers that the price has dropped, which draws attention to your ad."],

      ["h2", "How long your ad stays up"],
      ["p", "Your ad stays up for 30 days. In the last week a renew button appears in «My listings» so you can extend it for another 30 days. When the car is sold, tap «Sold» and the ad disappears."],

      ["cta", { text: "Post your car now. It takes a minute.", href: "#sell", label: "Start selling" }],
    ],
  },

  faq: {
    title: "Frequently asked questions",
    short: "FAQ",
    description: "Answers to the most common questions about CarsUAE: is posting free, how long an ad stays up, how to edit or delete your ad, how to contact a seller, and how to report a bad ad.",
    body: [
      ["h2", "For sellers"],
      ["faq", [
        ["Is posting an ad free?", "Yes. Posting an ad on CarsUAE is completely free, and we take no commission on the sale."],
        ["How do I post my car?", "Sign in with your email or Google account, tap «Sell your car», fill in the car's details, add photos, then tap publish."],
        ["How many photos can I add?", "Up to 8 photos per ad. The site rejects photos that don't show a car."],
        ["How long does an ad stay up?", "30 days. In the last 7 days a renew button appears in «My listings» so you can extend it for another 30 days."],
        ["How do I change the price or details?", "Go to «My listings» and tap the edit button on the ad. If you lower the price, buyers see that the price has dropped."],
        ["I sold the car. What now?", "Go to «My listings» and tap «Sold». The ad disappears from the site, and you can delete it completely if you like."],
        ["Is my phone number shown publicly?", "Yes, your phone number appears on the ad so buyers can call you or message you on WhatsApp. Your email is never shown."],
      ]],
      ["h2", "For buyers"],
      ["faq", [
        ["Do I need an account to browse?", "No. You can browse every car and contact sellers on WhatsApp without an account. You only need one to save favourites or post an ad."],
        ["Does CarsUAE sell cars itself?", "No. CarsUAE is a listings platform. The deal is directly between you and the seller, so contact them from the ad."],
        ["How can I make sure the car is in good condition?", "Check the VIN for free on our «VIN check» page, and take the car to an approved inspection centre before you pay. See also our article on inspecting a used car before buying."],
        ["What does «Verified dealer» mean?", "It's a badge we give to brokers and showrooms we have worked with and checked. As with any deal, still inspect the car and its papers yourself."],
        ["I found a suspicious ad. What should I do?", "Tap «Report» on the ad and choose a reason. An ad that gets several reports is hidden automatically until we review it."],
      ]],
      ["h2", "Your account"],
      ["faq", [
        ["I didn't get the confirmation email.", "Check your spam folder. You can also tap «Resend» in the sign-up window, or sign in with Google, which needs no email confirmation."],
        ["How do I delete my account?", "Write to us from the «Contact us» page using your registered email, and we will delete your account and ads."],
      ]],
      ["cta", { text: "Didn't find your answer?", href: "/contact", label: "Contact us" }],
    ],
  },

  safety: {
    title: "Safety tips and avoiding scams",
    short: "Safety tips",
    description: "How to protect yourself when buying or selling a used car in the UAE: signs of fake ads, paying safely, viewing the car, and transferring ownership without problems.",
    body: [
      ["p", "Most buyers and sellers are honest, but like any market, some people try to scam. These tips protect you whether you're buying or selling."],

      ["h2", "Signs of a fake ad"],
      ["ul", [
        "The price is far below the market for no clear reason.",
        "The seller is «travelling» or «outside the country» and wants to ship the car after you transfer money.",
        "They ask for a deposit or any payment before you see the car.",
        "They refuse calls or viewings and want everything done by message.",
        "They pressure you: «Other people want it, transfer now».",
        "The photos look copied from the internet, or don't match the car you see.",
      ]],
      ["tip", "The golden rule: never transfer any money before you have seen the car with your own eyes and checked its papers."],

      ["h2", "Tips for buyers"],
      ["ul", [
        "View the car in a public place in daylight, and take someone with you if you can.",
        "Make sure the name on the registration (mulkiya) matches the seller, or that they hold an official power of attorney.",
        "Check the VIN and match it with the registration card and with the number on the car itself.",
        "Ask whether the car has a bank loan on it or unpaid fines.",
        "Have the car inspected at an approved centre before you pay.",
        "Pay the full amount at the time of the ownership transfer, ideally by bank transfer so there is proof of payment.",
      ]],
      ["cta", { text: "Check the VIN for free before the viewing.", href: "/vin-check", label: "VIN check" }],

      ["h2", "Tips for sellers"],
      ["ul", [
        "Watch out for a «buyer» who wants to pay more than the price and asks you to send back the difference.",
        "Don't send full photos of your registration or Emirates ID to anyone before you have agreed the sale.",
        "Don't hand over the car or the keys until the full amount has reached your account.",
        "Don't tap strange links that claim to be a «payment» or «sale confirmation».",
        "Do the ownership transfer yourself with the buyer at a service centre or through the official app, and take the car off your insurance after the sale.",
      ]],

      ["h2", "If you come across a scam"],
      ["ul", [
        "Tap «Report» on the ad, or write to us from the contact page, and we will review the ad quickly.",
        "If you lost money, report it to the police right away through the official channels in your emirate, and call your bank to try to stop the transfer.",
      ]],
      ["cta", { text: "Seen a suspicious ad?", href: "/contact", label: "Tell us" }],
    ],
  },

  dealers: {
    title: "For brokers and car ad accounts: a free partnership with CarsUAE",
    short: "For dealers & brokers",
    description: "Do you run a car ads account in the UAE? We post your clients' ads for free on CarsUAE and our Instagram, Facebook and TikTok accounts, and every ad says it came from your account.",
    body: [
      ["p", "Do you have an Instagram account where you post car ads for your clients? Every ad you post on your page can also go on the CarsUAE website and our accounts for free, credited to your account."],

      ["h2", "What you get"],
      ["ul", [
        "Every ad carries the line «📢 Ad from the account» with your account name and link: free promotion for you in every ad.",
        "Your clients get more exposure: your page, carsuae.net, and CarsUAE's Instagram, Facebook and TikTok accounts.",
        "Your clients' cars reach more buyers and sell faster, so they come back to you.",
        "A page on the site in your account's name that gathers all your ads.",
        "Every car gets its own page that shows up on Google.",
        "The car owner's number is shown on the ad, and buyers contact them directly.",
        "No fees, subscription or commission for you.",
      ]],

      ["h2", "How it works: pick what suits you"],
      ["ol", [
        "Send us the post link on WhatsApp after you post it on your page, and we put it up.",
        "Or do nothing: we take the ads straight from your account, with photos and details, and post them.",
      ]],
      ["tip", "Once each ad is live we send you its link. If the car sells or the price changes, tell us and we update it."],

      ["h2", "How to start"],
      ["ol", [
        "Message us from the contact page or on WhatsApp with your Instagram account name.",
        "We set up your own page on the site.",
        "We start posting your ads right away.",
      ]],
      ["cta", { text: "Want to show your cars on CarsUAE?", href: "/contact", label: "Contact us" }],
    ],
  },

  about: {
    title: "About us",
    short: "About us",
    description: "CarsUAE is a used car marketplace for the UAE, in Arabic and English: free listings, direct contact between seller and buyer, and tools that help you buy with confidence.",
    body: [
      ["p", "CarsUAE (carsuae.net) is an online marketplace for used cars in the United Arab Emirates, built in Arabic from the start and now in English too. Our aim is simple: make it easy for people to buy and sell their cars, with no hassle and no fees."],

      ["h2", "What makes us different"],
      ["ul", [
        "Arabic and English: the whole site works in both languages.",
        "Free: posting an ad is free, and we take no commission on the sale.",
        "Direct contact: buyers talk to sellers on WhatsApp or by phone, with no middleman.",
        "Simple: post your car from your phone in a minute.",
        "Helpful tools: a free VIN check, plus articles and tips before you buy.",
        "We protect the market: we review reports, and ads that break the rules are removed.",
      ]],

      ["h2", "Where we cover"],
      ["p", "We list cars from every emirate: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah and Al Ain, and you can filter by emirate, make, price, year and mileage."],

      ["h2", "Get in touch"],
      ["p", "Have a suggestion or a comment? We'd love to hear from you."],
      ["cta", { text: "Write to us any time.", href: "/contact", label: "Contact us" }],
    ],
  },

  terms: {
    title: "Terms and conditions",
    short: "Terms",
    description: "Terms of use for CarsUAE, the UAE used car marketplace: posting ads, the responsibilities of sellers and buyers, allowed content, and the limits of the site's liability.",
    body: [
      ["p", "Welcome to CarsUAE (carsuae.net). By using the site or posting an ad on it, you agree to these terms. If you do not agree, please do not use the site. These terms are also published in Arabic; if the two versions differ, the Arabic version prevails."],

      ["h2", "1. What CarsUAE is"],
      ["p", "CarsUAE is an online listings platform that brings together sellers and buyers of used cars in the United Arab Emirates. The site does not buy or sell cars and is not a party to any deal between a seller and a buyer. Our role is only to show the ads and make contact easier."],

      ["h2", "2. Your account"],
      ["ul", [
        "You need an account (email or Google) to post an ad or save cars to your favourites.",
        "You are responsible for the accuracy of your details, for protecting your password, and for any activity on your account.",
        "You must be 18 or older to post an ad.",
      ]],

      ["h2", "3. Posting ads"],
      ["ul", [
        "Posting an ad is free.",
        "You must own the car or be officially authorised to sell it.",
        "The ad's information must be correct: make, model, year, mileage, price, specs and condition.",
        "The photos must be of the actual car for sale.",
        "The phone number in the ad is shown to users so they can contact you, and you agree to this when you post.",
        "An ad stays up for 30 days and can be renewed before it ends. You can mark it «Sold» or delete it at any time.",
        "We may post ads in coordination with brokers or car owners with their consent; these show the car owner's number.",
      ]],

      ["h2", "4. Prohibited content"],
      ["ul", [
        "Fake ads, or ads for cars that don't exist or aren't owned by the advertiser.",
        "Misleading information about the car's condition, history or mileage.",
        "Stolen cars, or cars with a legal bar on sale, without saying so.",
        "Any content that breaks UAE law, is offensive or infringes others' rights, including photos copied from other people's ads without permission.",
        "Using the site to harvest users' data or send spam.",
      ]],
      ["p", "We may edit, hide or delete any ad, or suspend any account, if we believe it breaks these terms, without prior notice. An ad that receives several reports is hidden automatically until it is reviewed."],

      ["h2", "5. Responsibilities of sellers and buyers"],
      ["ul", [
        "A deal is a direct agreement between the seller and the buyer, who are responsible for checking the car, the papers, the price, the payment method and the ownership transfer.",
        "We advise buyers to have the car inspected at an approved centre before buying, and not to pay anything before viewing the car.",
        "CarsUAE does not guarantee the accuracy of ads or the condition of cars, and is not responsible for any dispute or loss arising from a deal between users.",
      ]],

      ["h2", "6. The VIN check tool and articles"],
      ["p", "The VIN check tool and the articles on the site are for general information only. VIN data comes from external databases and may be incomplete or inaccurate for some cars; it does not replace an inspection at an approved centre or a check with the dealer."],

      ["h2", "7. Intellectual property"],
      ["p", "The site's design, logo and text belong to CarsUAE. By posting an ad, you allow us to show its photos and content on the site and on our social media accounts to promote it, and you confirm that you have the right to use those photos."],

      ["h2", "8. Limitation of liability"],
      ["p", "We provide the site «as is». We try to keep it available and free of errors, but cannot always guarantee that. To the extent permitted by law, CarsUAE is not liable for any direct or indirect damage arising from using the site or relying on its content."],

      ["h2", "9. Changes to these terms"],
      ["p", "We may change these terms from time to time and will publish the updated version on this page with its date. Continuing to use the site after a change means you accept the new terms."],

      ["h2", "10. Governing law"],
      ["p", "These terms are governed by the laws of the United Arab Emirates."],

      ["cta", { text: "Have a question about the terms?", href: "/contact", label: "Contact us" }],
    ],
  },

  privacy: {
    title: "Privacy policy",
    short: "Privacy policy",
    description: "How CarsUAE collects, uses and protects your data: your account, ads, phone number, visit statistics and outside services, and your rights to access and deletion.",
    body: [
      ["p", "Your privacy matters to us. This page explains what data CarsUAE (carsuae.net) collects, why, who we share it with, and how you can control it. This policy is also published in Arabic; if the two versions differ, the Arabic version prevails."],

      ["h2", "1. Data we collect"],
      ["ul", [
        "Account data: your email, and your name if you sign in with Google. Your password is stored encrypted and we cannot see it.",
        "Ad data: the car's details, photos, price, emirate, the seller's name and phone number.",
        "Your activity on the site: the cars you save to favourites and the reports you send about ads.",
        "Visit statistics: we record the page you visited and where you came from (such as Instagram, Google or a direct link), without your name or IP address, to count visits and views of each ad. We also count taps on each ad's WhatsApp and call buttons, without any data about you or the content of your messages.",
        "Technical data: our hosting providers may log ordinary technical data (such as IP address and browser type) to run and protect the site.",
      ]],

      ["h2", "2. What is shown publicly"],
      ["ul", [
        "The ad's details, photos and the seller's name are visible to all visitors.",
        "Your phone number appears on the ad so buyers can call you or message you on WhatsApp.",
        "We may also share your ad on CarsUAE's Instagram, Facebook and TikTok accounts.",
        "Your email is never shown to anyone.",
      ]],

      ["h2", "3. Why we use your data"],
      ["ul", [
        "To run your account and show your ads and favourites.",
        "To send necessary messages such as email confirmation.",
        "To contact you about your ad.",
        "To review reports and protect the site from fake ads and fraud.",
        "To improve the site using visit statistics.",
      ]],
      ["p", "We don't sell your data to anyone, and we don't use it for third-party advertising."],

      ["h2", "4. Outside services we use"],
      ["ul", [
        "Supabase: to store accounts, ads and photos.",
        "Vercel: to host the site.",
        "Resend: to send confirmation emails.",
        "Google: when you choose to sign in with Google.",
        "The US NHTSA database: when you use the VIN check, only the VIN is sent to get the specs.",
      ]],
      ["p", "Some of these services store data on servers outside the UAE and follow their own data protection standards."],

      ["h2", "5. Browser storage"],
      ["p", "The site uses your browser's local storage (Local Storage and Session Storage) to keep you signed in and to avoid counting the same visit more than once. We don't use advertising trackers."],

      ["h2", "6. How long we keep data"],
      ["ul", [
        "Sold or expired ads disappear from the site, but we may keep a copy in the database for statistics and dispute resolution, unless you ask us to delete it.",
        "When you delete your ad yourself, the ad and its photos are removed from the database.",
        "We keep account data until you ask us to delete your account.",
      ]],

      ["h2", "7. Your rights"],
      ["p", "You can ask to see or correct your data, or to delete your account and ads, at any time by emailing us at the address below. We reply to requests as soon as we can."],

      ["h2", "8. Data protection"],
      ["p", "We use an encrypted connection (HTTPS) and permissions that stop any user from changing someone else's data. Even so, no method of sending or storing data online is 100% secure."],

      ["h2", "9. Changes to this policy"],
      ["p", "We may update this policy if the site's services change, and will publish the new version here with its date."],

      ["cta", { text: "Questions about your data, or want to delete your account?", href: "/contact", label: "Contact us" }],
    ],
  },

  contact: {
    title: "Contact us",
    short: "Contact us",
    description: "Contact the CarsUAE team: questions about ads, reporting a bad ad, data deletion requests, or partnerships with showrooms and brokers.",
    body: [
      ["p", "We'd love to hear from you. Write to us any time and we'll get back to you as soon as we can."],
      ["contact", null],

      ["h2", "You can contact us about"],
      ["ul", [
        "Help posting or editing your ad.",
        "Reporting a fake or rule-breaking ad (you can also tap «Report» on the ad itself).",
        "Asking to see your data or delete your account.",
        "Showrooms and brokers who want to list their cars on CarsUAE.",
        "Any suggestion to improve the site.",
      ]],
      ["tip", "CarsUAE doesn't sell cars itself. To ask about a specific car, contact the seller directly with the WhatsApp or call button on the ad."],
    ],
  },
};

export const ARTICLES_EN = {
  "odometer-tampering-uae": {
    title: "Odometer tampering on used cars in the UAE: how to find the real mileage before you buy",
    description: "How to spot a rolled-back odometer on a used car in the UAE: normal mileage by model year, where to find mileage records, signs to look for, and what to do if cheated.",
    body: [
      ["p", "A clean car, a good price and low mileage. Before you celebrate, ask yourself: is that mileage real? Odometer tampering exists in the used market, and UAE courts ruled on several cases in 2026. The hard part is that you cannot see it: the car shines and the number looks fine. The good news is that the real mileage is usually recorded somewhere else. This guide shows where to look, what mileage is normal for each model year, and what to do if you discover the fraud after buying."],

      ["h2", "1. Why do people roll back odometers?"],
      ["p", "Because mileage changes the price. In a case decided by a court in Al Ain and reported by Emarat Al Youm in February 2026, a young man paid AED 85,000 for a car advertised with under 13,000 km. The dealer's records showed about 149,000 km. The expert said the defect cut the car's value by about AED 25,000. The court cancelled the sale, ordered a refund and added AED 10,000 in compensation."],
      ["p", "Note one thing: the seller had sent odometer photos and mileage check reports, and the buyer had inspected the car himself. None of that revealed anything. The dealer's records did."],

      ["h2", "2. What mileage is normal for each model year?"],
      ["p", "To know if a number is odd, you need to know what is normal. These figures come from 1,052 cars listed on CarsUAE today (2011 models and newer, mileage as stated by the seller):"],
      ["ul", [
        "2024 and newer: median about 40,000 km; half the cars are between 20,000 and 68,000.",
        "2021 to 2023: median about 98,000 km; half are between 70,000 and 130,000.",
        "2018 to 2020: median about 162,000 km; half are between 124,000 and 207,000.",
        "2015 to 2017: median about 189,000 km; half are between 140,000 and 248,000.",
        "2011 to 2014: median about 215,000 km; half are between 169,000 and 280,000.",
      ]],
      ["p", "So a 2018 car showing 40,000 km is far below the usual. It may be genuine: a second car at home, or an owner who lives abroad. But a rare number needs proof, not words."],
      ["tip", "Do not fear high mileage. A 180,000 km car with a full record is safer than one showing 60,000 km without a single invoice."],

      ["h2", "3. Where can you find the real mileage?"],
      ["p", "This is the most important step, because records are more honest than the odometer. Start at the top:"],
      ["ol", [
        "The dealer: take the VIN and ask the seller to call the dealer or go with you, then look at the mileage recorded at each service visit. If the last recorded visit is higher than the odometer, the matter is settled.",
        "RTA vehicle condition certificate (Dubai): the RTA said it covers distance driven, annual test results, insurance and ownership. It is requested at rta.ae with the VIN, and the owner must approve with a code sent to their phone. Check the current fee on the site, and note that some cars have no records.",
        "Federal accident records: the Emirates Vehicle Gate (evg.ae) has an accident enquiry by VIN. It may show the mileage at the time of an accident, so compare it with the odometer.",
        "Imported cars: ask for a history report from a known provider, such as Carfax for American cars. Mileage is usually recorded there at auctions and inspections.",
        "Garage invoices and oil change stickers: look in the glove box, on the door frame and under the bonnet. Sometimes whoever rolled back the odometer forgets the sticker.",
      ]],
      ["cta", { text: "Start with the VIN: check it free on our site to confirm the model year and country of manufacture match the ad, then ask the dealer.", href: "/vin-check", label: "VIN check" }],

      ["h2", "4. Signs you can see yourself"],
      ["p", "These signs do not prove fraud on their own, but they tell you when to be suspicious:"],
      ["ul", [
        "Pedals: a worn-smooth brake pedal with 40,000 km on the clock does not add up. If the pedals are new and the rest is tired, ask why they were changed.",
        "Steering wheel, driver's seat and gear lever: peeling or very shiny leather means long use.",
        "Tyres: the US safety agency NHTSA says a car with 20,000 miles (about 32,000 km) or less should still have its original tyres. If they were changed, ask why.",
        "The instrument cluster: scratched screws around the dashboard, a loose-fitting panel or warning lights that do not work are all reasons to ask questions.",
        "What the seller says: \"I don't know about the service history\" or \"the book is lost\" together with very low mileage.",
      ]],
      ["p", "At the inspection centre, ask specifically for a computer check of the mileage. Many cars store mileage in more than one computer, such as the gearbox unit, not only in the cluster. The regular renewal test is not enough: in another Al Ain case in May 2026, the odometer had been cut by 68,290 km, and the expert said only a specialist centre could detect it."],
      ["cta", { text: "Want the full checklist for the body, engine and gearbox?", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],

      ["h2", "5. Protect yourself before you pay"],
      ["ul", [
        "Write the mileage in the sale contract as a number, with a line where the seller confirms it is the true mileage.",
        "Keep a copy of the ad and the WhatsApp chats, and photograph the odometer on delivery day.",
        "Do not pay a deposit before you see the dealer's record.",
        "If the seller refuses to give you the VIN or refuses an inspection, walk away.",
      ]],

      ["h2", "6. Already bought it and found the odometer was changed?"],
      ["p", "The key point: do not delay. In a case reported by Emarat Al Youm in November 2026, a buyer paid AED 120,000 and the expert confirmed the odometer was changed before the sale. Even so, the Abu Dhabi commercial court did not hear her claim, because she received the car in August 2025 and only filed in October 2026. The court applied a six-month limit from delivery for hidden defects, and did not apply the one-year limit for fraud because she could not prove the seller knew."],
      ["ol", [
        "Get a written report from the dealer or a specialist centre showing the recorded mileage.",
        "Notify the seller in writing straight away and keep the message.",
        "If the seller is a showroom or trader, you can complain to the consumer protection authority in your emirate or the Ministry of Economy and Tourism.",
        "Speak to a lawyer quickly. Time limits differ by type of sale and circumstances, and only a lawyer can tell you what applies to you.",
      ]],
      ["tip", "This is general information, not legal advice. Laws and time limits can change, so confirm with a lawyer or an official body."],

      ["h2", "Summary"],
      ["p", "The odometer is just a number; the record is the evidence. Compare the mileage with what is normal for the model year, ask the dealer using the VIN, have the car checked at a specialist centre, and write the mileage in the contract. An hour of questions can save you tens of thousands and months in court."],
      ["cta", { text: "Ready to look? Browse used cars and compare the mileage of several cars from the same year.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "used-lexus-es-buying-guide": {
    title: "Used Lexus ES for sale in the UAE: buying guide and prices, 2007 to 2025",
    description: "Buying a used Lexus ES in the UAE? ES 250 vs ES 350 vs hybrid, the dashboard problem in the heat, what to check before you buy, and ES prices on CarsUAE now.",
    body: [
      ["p", "The Lexus ES is one of the most wanted luxury sedans in the UAE. Why? It has Lexus comfort and quiet, but its parts and servicing are close to the Camry, because it shares the same base. If you want a luxury car for work and family without German running costs, the ES makes sense. But the market has different generations and engines, and many cars are US imports. This guide covers the generations, the known problems, what to check and current prices on our site."],

      ["h2", "1. Which generation?"],
      ["ul", [
        "Fifth generation (2007 to 2012): ES 350 with a 3.5-litre V6, facelifted in 2010. Cheap now, but most have high mileage and are over 14 years old.",
        "Sixth generation (2013 to 2018): two versions arrived in the UAE: the ES 250 with a 2.5-litre four-cylinder (the same idea as the Camry engine) and the V6 ES 350. There is also an ES 300h hybrid. The 2016 facelift changed the grille and lights.",
        "Seventh generation (2019 to 2025): an all-new shape, roomier inside, as ES 250, ES 350 and ES 300h hybrid. A 2022 update brought a new screen and safety systems.",
        "Eighth generation (2026): arrived in the Middle East in September 2026 as the ES 350h hybrid and the electric ES 500e. It is new, so used ones are rare.",
      ]],
      ["tip", "The ES 250 is cheaper on fuel and parts; the ES 350 is stronger on highways and hills. If you mostly drive in the city, the 250 is more than enough."],

      ["h2", "2. Known problems in a used ES"],
      ["p", "The ES is generally one of the most reliable cars in its class, but there are points to watch:"],
      ["ul", [
        "Fifth-generation dashboard: owners of 2007 and later ES 350s reported the dashboard turning sticky, shiny and cracked in heat and sun, reflecting glare on the windscreen. The usual fix was replacing the whole dashboard. In the UAE climate this shows sooner, so look at it and touch it.",
        "Carbon deposits: some early sixth-generation cars are reported to build up carbon on the valves. Watch for a rough idle or weak pull.",
        "Recalls: older cars in this range have been covered by various recall campaigns over the years. Do not assume they were done; take the VIN and ask the dealer.",
        "Hybrid: the hybrid battery is expensive if it fails. On an ES 300h, have the battery checked by the dealer or a specialist garage before you pay.",
        "Screen and controls: on early seventh-generation cars, people found the touchpad awkward to use. It is not a fault, but try it before you buy.",
      ]],
      ["cta", { text: "Have the VIN? Check it free on our site and confirm the model year and country of manufacture.", href: "/vin-check", label: "VIN check" }],

      ["h2", "3. GCC or American?"],
      ["p", "This is the key point with the ES. Of the 17 ES ads on our site now, 8 are American specs, 6 GCC, one Japanese and the rest did not state specs. So more than half are imports."],
      ["ul", [
        "American cars are usually cheaper, but may come from an auction after an accident or flood. Ask for a vehicle history report and check the floor, carpets and under the seats.",
        "GCC cars are built for the heat (stronger radiator and AC), and you can ask the local dealer about their service history directly.",
        "The price gap should be clear. If the American car costs about the same as a GCC one, take the GCC car.",
      ]],
      ["cta", { text: "How do you tell GCC from American specs? Read our guide.", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],

      ["h2", "4. What to check before you buy"],
      ["p", "Do not rely on the Lexus name alone. A car that is 10 years old or more depends more on its owner than on the brand. Take it to a garage you trust or an inspection centre before you pay. The main points:"],
      ["ol", [
        "Start the engine cold, listen for any ticking and look at the exhaust smoke.",
        "Drive on the highway and feel the gear changes: smooth, no jolts or delay.",
        "Run the AC on cold for ten minutes at midday and check it cools well.",
        "Check the dashboard and leather: cracks, shine or peeling from the sun.",
        "Test all electrics: screen, camera, sensors and power seats.",
        "Put the car on a lift: oil leaks, rust, or signs of repaint and accidents.",
        "Ask for the dealer service record and compare its mileage with the odometer. Note that many cars for sale have over 200,000 km.",
      ]],
      ["tip", "The ES handles high mileage well if it was serviced regularly. A 200,000 km car with full invoices is better than a 120,000 km car you know nothing about."],

      ["h2", "5. Lexus ES prices on CarsUAE now"],
      ["p", "These are real figures from 17 Lexus ES ads on our site today. They are sellers' asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 53,000.",
        "2010 to 2015 models: 6 cars, AED 16,000 to 38,000.",
        "2016 to 2018 models: 7 cars, AED 33,000 to 72,000, median about 57,000.",
        "2019 and newer: 3 cars, AED 80,000 to 110,000.",
      ]],
      ["p", "Note that cars of the same year can differ by tens of thousands, usually because of specs (GCC or American) and mileage. Compare two cars with the same specs before judging a price."],
      ["cta", { text: "Browse all Lexus ES cars for sale now and contact the seller directly.", href: "/used-cars/lexus/es", label: "Lexus ES for sale" }],

      ["h2", "6. Summary"],
      ["p", "If your budget is under 40,000, a GCC sixth-generation car with reasonable mileage is the smartest choice. If you can reach 80,000 or more, the seventh generation gives a newer look and more safety. Either way: check the VIN, know the specs, and do not pay a deposit before seeing the car yourself."],
    ],
  },
  "used-mitsubishi-pajero-buying-guide": {
    title: "Used Mitsubishi Pajero for sale in the UAE: buying guide and prices, 1999 to 2017",
    description: "Buying a used Mitsubishi Pajero in the UAE? Generations and engines, the airbag recalls, the timing belt, what to check, and Pajero prices on CarsUAE now.",
    body: [
      ["p", "The Pajero is one of the best-known 4x4s in the UAE. Production ended in 2021, so any Pajero of the familiar shape is now a used one. The appeal is a family car with real four-wheel drive for far less than a Land Cruiser or Patrol. But most of those for sale are over 10 years old, so the inspection matters more than the price. This guide covers the generations and engines, the recall to ask about first, what to check and current prices on our site."],

      ["h2", "1. Which generation and engine?"],
      ["ul", [
        "Third generation (1999 to 2006): the first Pajero with a one-piece (monocoque) body instead of body-on-frame, so it rides more comfortably. Cheap now, but 20 or more years old.",
        "Fourth generation (2006 until production ended in 2021): most of what you will find. The same body concept, with stability and traction control.",
        "Engines: all petrol V6 in our ads, 3.0, 3.5 and 3.8 litres. In the 2016 model, for example, the 3.5 makes about 186 hp and the 3.8 about 246 hp, a clear difference on hills and long trips.",
        "Two doors or four: there is a short version and a long seven-seat version. The short one is lighter and easier in the desert; the long one suits families.",
      ]],
      ["tip", "Do not confuse the Pajero with the Montero Sport (some people call it Pajero Sport). It is a different car with different prices and parts, so check the name on the registration card before comparing prices."],

      ["h2", "2. Most important: the airbag recall"],
      ["p", "Do not skip this one. Al Habtoor Motors, the Mitsubishi dealer in the UAE, has announced several campaigns to replace airbag inflators in the Pajero. The propellant inside can deteriorate with heat and humidity over the years, and the inflator housing may rupture when the airbag deploys in a crash. The replacement is free."],
      ["ul", [
        "Passenger airbag, model years 2013 to 2017: 53,918 cars in the UAE (announced in March 2018).",
        "Passenger airbag, model years 2010 to 2013: a campaign announced in 2017.",
        "Driver airbag: the dealer lists a campaign on a number of Pajeros from 2006 to 2016, and another on Japanese-built cars from 1996 to 2000.",
      ]],
      ["p", "So most Pajeros on the market may fall under one or more of these campaigns. Take the VIN from the seller, enter it on the recall page of the Al Habtoor Mitsubishi website or call the dealer, and ask: is the car included, and was the part replaced? If it was not, have the seller do it before the sale, or book it yourself as soon as you buy."],
      ["cta", { text: "Have the VIN? Check it free with us to confirm the model year and country of build before you call the dealer.", href: "/vin-check", label: "VIN check" }],

      ["h2", "3. Common problems in a used Pajero"],
      ["ul", [
        "Timing belt: on the 3.8 it is due at about 100,000 to 110,000 km, and some technicians advise doing it earlier. The dealer itself warns that a worn belt can severely damage the engine. Ask when it was last changed; with no invoice, count its cost as part of the price.",
        "Oil consumption: the 3.0 and 3.8 can start using oil after about 100,000 km. Check the level yourself and watch for blue exhaust smoke.",
        "Gearbox: the 5-speed automatic is known to be durable, but a shudder between third and fourth can appear after 150,000 km.",
        "Driveshaft joints: a vibration or knock as you pull away can mean worn driveshaft joints.",
        "Brake discs: the original discs can warp, which you feel as steering shake under braking.",
        "Rear A/C: a known weak point on high-mileage cars.",
        "Rust underneath: especially on cars driven on sabkha or kept near the sea.",
      ]],

      ["h2", "4. What to check before you buy"],
      ["ol", [
        "Start the engine cold, listen for rattles and look at the colour of the smoke.",
        "Test every four-wheel-drive mode (2H, 4H, 4HLc, 4LLc) and make sure each engages without grinding or delay. If the car has a rear differential lock, test that too.",
        "Pull away gently, then drive at highway speed, and brake from speed in a safe place: no shaking and no pulling.",
        "Run the front and rear A/C on cold for ten minutes at midday.",
        "Put the car on a lift: rust, desert damage, oil leaks from the engine or differentials, and torn driveshaft boots.",
        "Look at the door edges, tailgate, roof and around the glass: any rust or mismatched paint needs an answer.",
        "Ask for the dealer history and service invoices, and compare their mileage with the odometer.",
      ]],
      ["tip", "If the car has a lift kit, inspect it more closely. Lifting can affect the rear driveshaft, and usually means a lot of desert use."],
      ["cta", { text: "Want the full step-by-step inspection list?", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],

      ["h2", "5. GCC or imported?"],
      ["p", "GCC Pajeros are easy to find: of the 19 listed on our site, 16 are GCC spec and the other 3 do not state the spec. There is little reason to take an import unless its price and condition justify it. With a GCC car you can ask the local dealer directly about its history and recalls."],

      ["h2", "6. Pajero prices on CarsUAE now"],
      ["p", "These are real numbers from 19 Pajero ads on our site today (one has no price). They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 23,000.",
        "Model years 1999 to 2006: 4 cars, AED 11,800 to 17,000, with 200,000 to 333,000 km.",
        "Model years 2009 to 2011: 7 cars, AED 8,500 to 25,000, median about 21,000.",
        "Model years 2013 to 2017: 8 cars, AED 23,000 to 44,000, median about 32,000; half have less than 165,000 km.",
      ]],
      ["p", "Notice that a 2010 and a 2014 can be only a few thousand dirhams apart. If your budget allows, a newer car with lower mileage and a clear history costs you less than a cheaper one that needs a belt, A/C and driveshaft work."],
      ["cta", { text: "Browse every Pajero listed now and contact the seller directly.", href: "/used-cars/mitsubishi/باجيرو", label: "Pajero for sale" }],

      ["h2", "7. There is a new Pajero: should you wait?"],
      ["p", "Mitsubishi unveiled the new Pajero on 2 September 2026: a ladder frame, a 2.4-litre turbo diesel, an 8-speed automatic and seven seats. It is expected in the Middle East and the UAE in 2027, with no UAE price announced yet. It will be in a very different price class. If your budget is AED 20,000 to 40,000, a used fourth generation is your option; what matters is picking a clean one with the recall work done."],
    ],
  },
  "used-ford-f150-buying-guide": {
    title: "Used Ford F-150 for sale in the UAE: buying guide and prices, 2012 to 2025",
    description: "Buying a used Ford F-150 in the UAE? The generations, known faults and recalls, what to check before you pay, and F-150 prices on CarsUAE right now.",
    body: [
      ["p", "The Ford F-150 is one of the most common pickups in the UAE: for work, for the desert, and as a daily car for many people. On CarsUAE it is the most listed Ford, with 22 ads right now. But the F-150 is not one truck: there are several generations, engines and gearboxes, each with points to watch. This guide covers the generations you will find, the known problems, what to check and current prices on our site."],

      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "12th generation (model years 2009 to 2014): V8 engines of several sizes and a turbocharged EcoBoost V6. Simple and cheap now, but most have high mileage.",
        "13th generation (model years 2015 to 2020): the big change was an aluminium body instead of steel, making the truck lighter. From 2017 the 10-speed automatic started replacing the 6-speed. This is the generation most listed on our site.",
        "14th generation (from model year 2021): a newer cabin and screens, and a PowerBoost hybrid that pairs the 3.5 EcoBoost with an electric motor. The 5.0-litre V8 is still offered, and the Raptor is the off-road performance version.",
      ]],
      ["tip", "Before comparing prices, know the engine: 5.0 V8, 3.5 EcoBoost or 2.7 EcoBoost. The same model year can differ a lot in price and upkeep by engine and trim (XL, XLT, Lariat, Platinum, Raptor)."],

      ["h2", "2. Common problems in a used F-150"],
      ["ul", [
        "Rattle at start-up: for 2017 to 2020 trucks with the 3.5 EcoBoost, Ford issued a service bulletin about cam phaser noise at start-up after the truck has sat for a long time, or a knock at idle. Start it cold and listen carefully.",
        "Coolant leaks and overheating: the 2017 3.5 EcoBoost is known for coolant leaks and overheating. In UAE heat, do not overlook this.",
        "Transmission: the 2013 6-speed has complaints of slipping and sudden downshifts, and newer generations also have complaints of harsh shifts or slipping. Watch for hard jolts or delayed shifts.",
        "Electrics: the 2016 model year has complaints about the screen, sensors and rear camera.",
        "4x4: on the newest generation there are complaints of four-wheel drive engaging late or not at all. Test it yourself before buying.",
      ]],

      ["h2", "3. Recalls and the VIN"],
      ["p", "In the US, Ford recalled about 1.4 million 2015 to 2017 F-150s with the 6-speed automatic, because the transmission can drop into second gear unexpectedly, which can make the rear tyres slip and cause a loss of control. The fix is free: a software update, and a part replacement if it has already failed. There is also a recall on some 2021 to 2023 trucks for rear axle bolts."],
      ["p", "For any truck you are considering, take the VIN and ask a Ford dealer in the UAE whether open campaigns exist and were done. If the truck came from the US or Canada, you can see recalls with our VIN check."],
      ["cta", { text: "Have the VIN? Check it free to see the model year, country of build and recalls where available.", href: "/vin-check", label: "VIN check" }],

      ["h2", "4. What to check before you buy"],
      ["ol", [
        "Start the engine cold (ask the seller not to start it before you arrive) and listen to the first seconds: any rattle or knock needs an answer.",
        "Look under the truck and around the engine: oil or coolant leaks, and chassis damage from desert driving.",
        "Drive it in traffic and on the highway and feel every shift: no jolts, no slipping, no sudden downshifts.",
        "Test four-wheel drive (4H and 4L) and check the lights come on and go off correctly.",
        "Check the bed and the tow hitch: heavy scratches and dents mean hard work or a lot of towing.",
        "Test the A/C at midday, the screen, cameras and sensors.",
        "Ask for the service history and have it checked at the dealer or a trusted garage with a computer scan.",
      ]],
      ["tip", "A pickup used for heavy work or towing trailers can look fine outside and be tired underneath. Ask the seller what it was used for; very high mileage with a low price is a reason to inspect more."],
      ["cta", { text: "Want the full step-by-step inspection list?", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],

      ["h2", "5. GCC or imported?"],
      ["p", "Of the 22 F-150s listed on our site, 13 are GCC spec, 2 Canadian, 2 American, and the rest do not state the spec. GCC trucks are built for our heat and usually have a dealer history here. Imports can be cheaper, but many US pickups are sold after accidents or floods, so confirm the history before you pay."],
      ["cta", { text: "Want the difference in detail and how to check the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],

      ["h2", "6. Ford F-150 prices on CarsUAE now"],
      ["p", "These are real numbers from 22 F-150 ads on our site today. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 66,000.",
        "Model years 2012 to 2014: 3 trucks, AED 20,000 to 38,000, median about 30,000, mostly over 200,000 km.",
        "Model years 2015 to 2020: 14 trucks, AED 29,000 to 130,000, median about 62,000; half have more than 185,000 km.",
        "Model years 2021 to 2025: 5 trucks, AED 62,500 to 165,000, median about 90,000, with much lower mileage.",
      ]],
      ["p", "The wide range within each group comes from trim and engine: a Raptor or Platinum is not a basic XL. Mileage and condition move the price by thousands of dirhams."],
      ["tip", "If you find a new-generation F-150 priced close to the old one, ask why before anything else: accident, flood, false mileage, or a hard working life."],
      ["cta", { text: "Browse every Ford F-150 listed now and contact the seller directly.", href: "/used-cars/ford/f-150", label: "Ford F-150 for sale" }],
    ],
  },
  "used-mercedes-g-class-buying-guide": {
    title: "Used Mercedes G-Class for sale in the UAE: buying guide and prices, 2010 to 2025",
    description: "Buying a used Mercedes G-Class (G-Wagon) in the UAE? Old vs new generation, known faults, what to check before you pay, and G-Class prices on CarsUAE now.",
    body: [
      ["p", "The G-Class, or G-Wagon, needs no introduction in the UAE: a boxy shape that has barely changed in decades and values that fall slowly compared with many luxury cars. On CarsUAE it is the most listed Mercedes SUV, with 25 ads right now. But a 2013 G and a 2025 G differ in more than price: they are different cars. This guide covers the generations, the known problems, what to check and current prices on our site."],

      ["h2", "1. Which generation? Old or new"],
      ["ul", [
        "Old generation (W463 up to model year 2018): body-on-frame, a solid front axle and hydraulic steering. Tough and capable off-road, but the ride is firm and the cabin feels dated next to its successor.",
        "New generation (from model year 2019): almost the same look but an all-new car. Independent double-wishbone front suspension, about 170 kg lighter, slightly longer and wider, a nine-speed 9G-TRONIC automatic, electric steering and two 12.3-inch screens. It keeps three differential locks (front, centre, rear) and a stronger low range.",
        "New-generation engines: the G 500 / G 550 with a 4.0-litre twin-turbo V8 (about 416 hp), and the AMG G 63 with the same size engine at 577 hp.",
        "2025 update: the new MBUX system with wireless Apple CarPlay and Android Auto, keyless entry and a 48-volt mild hybrid. The G 63 stays V8, while the regular version moved to a 3.0-litre turbo six (443 hp) instead of the V8.",
      ]],
      ["tip", "If you want the look and the name on a tighter budget, the old generation gets you a G for a quarter of the price of a new one or less. If you will drive it every day, though, the difference in ride and cabin is big: test both before you decide."],

      ["h2", "2. Common problems on a used G-Class"],
      ["ul", [
        "Oil or coolant leaks: petrol engines can leak oil from the oil cooler or filter housing gaskets, and coolant from the thermostat gasket. Look under the car and around the engine.",
        "Propshaft: a heavy shudder on the move can point to a worn propshaft.",
        "Differentials and locks: locks left unused for years can seize. Try all of them and ask when the diff oil was last changed.",
        "Suspension and steering: broken rear springs, especially on cars used off-road; the old generation's steering box is known to leak; wheel bearings wear with mileage.",
        "Rust and sunroof: check the tailgate, around the rear lights and underneath, and test the sunroof, since a failed seal lets water in at the front of the headliner.",
        "7G-TRONIC gearbox on the old generation: a failed speed sensor can cause random shifts or no shifting.",
        "Costly upkeep: AMG parts and engine or gearbox repairs are expensive, so a cheap car with no service history can cost more than the price gap.",
      ]],

      ["h2", "3. Recalls and the VIN"],
      ["p", "In the US about 2,400 model-year 2019 G 550 and G 63 cars were recalled because the front door wiring harnesses might be routed wrongly and get damaged as the doors open and close, which can affect the side airbags and automatic unlocking after a crash. The fix is free at the dealer."],
      ["p", "For any car you are considering, take the VIN and ask a Mercedes dealer in the UAE whether any campaigns are open and whether they were done, and ask for the dealer service record. If the car is a US or Canadian import, you can see recalls in our VIN check."],
      ["cta", { text: "Have the VIN? Check it for free and see the model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],

      ["h2", "4. What to check before you buy"],
      ["ol", [
        "Confirm the real generation and model year with the VIN: many older cars are fitted with a G 63 kit or a new-generation face and advertised as newer.",
        "Drive at different speeds and feel for any shudder, pulling or knocking over bumps.",
        "Try all three differential locks and the low range, and make sure the warning lights come on and go off properly.",
        "Look underneath for hits to the frame or differentials, sand, rust or oil leaks.",
        "Test all the electrics: screens, cameras, windows, sunroof, and the air conditioning at midday.",
        "Ask for the service history and have it inspected at the dealer or a Mercedes specialist with a computer scan.",
      ]],
      ["tip", "The G-Class holds its value, so don't rush. If the seller pushes you to transfer a deposit before an inspection, that is a reason to stop."],
      ["cta", { text: "Want the full step-by-step inspection list?", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],

      ["h2", "5. GCC or imported?"],
      ["p", "Of the 25 G-Class cars listed on our site, 15 are GCC spec, 2 European, 2 Korean, one other spec, and the rest did not state the spec. GCC cars are built for our heat and their history is usually with the local dealer. Imports can be cheaper, but ask why the car was sold abroad and check that warranty and dealer service cover it."],

      ["h2", "6. Mercedes G-Class prices on CarsUAE now"],
      ["p", "These are real figures from 25 G-Class ads listed on our site today. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 339,000.",
        "Old generation (2010 to 2016 models): 6 cars, from AED 120,000 to 199,000, median about 130,000.",
        "New generation (2019 to 2022 models): 12 cars, from AED 298,000 to 498,000, median about 337,000.",
        "2024 and 2025 models: 5 cars, from AED 635,000 to 945,000, median about 765,000.",
        "There are also two brand-new 2027 cars with zero kilometres at about AED 1,200,000 and above.",
      ]],
      ["p", "Note the big jump between the generations: the cheapest 2019 G on our site costs more than twice the old-generation median. Price also depends heavily on the version (a G 63 costs more than a G 500), mileage, spec and options."],
      ["tip", "If you find a new-generation G priced close to an old one, ask why before anything else: accident, flood, false mileage, or an older car in disguise."],
      ["cta", { text: "Browse every Mercedes G-Class listed now and contact the seller directly.", href: "/used-cars/mercedes-benz/الفئة-g", label: "Mercedes G-Class for sale" }],
    ],
  },
  "used-jeep-wrangler-buying-guide": {
    title: "Used Jeep Wrangler for sale in the UAE: buying guide and prices, 2010 to 2026",
    description: "Buying a used Jeep Wrangler in the UAE? JK vs JL, the engines, known faults and recalls, what to check before you pay, and Wrangler prices on CarsUAE now.",
    body: [
      ["p", "The Wrangler has its own crowd in the UAE: it goes off-road, the roof and doors come off in winter, and its look barely changes over the years. On CarsUAE it is the most listed Jeep, with more than 30 ads right now. Used Wranglers vary a lot, though: there are two different generations, different engines, and many have been modified and driven hard in the desert. This guide covers the generations, the known problems, what to check and current prices on our site."],

      ["h2", "1. Which generation? JK or JL"],
      ["ul", [
        "JK (2007 to 2018): the first generation with a four-door (Unlimited). Until 2011 it had a fairly weak 3.8-litre V6; from model year 2012 it got the much stronger 3.6-litre Pentastar V6 (285 hp) with a five-speed automatic. Early cars had electrical problems, so most advice is to buy 2012 or newer.",
        "JL (model year 2018 to today): about 90 kg lighter, aluminium doors, an eight-speed automatic and a screen with Apple CarPlay and Android Auto. It comes with the 3.6 V6 or a 2.0-litre four-cylinder turbo (270 hp) with mild hybrid.",
        "2024 update (facelifted JL): a new front grille, a 12.3-inch screen and standard side curtain airbags for both rows. In the UAE the 2.0 turbo went into Sport and Sahara, the 3.6 stays in the Rubicon, and there is a Rubicon 392 with a 6.4 V8.",
      ]],
      ["p", "Note that a 2018 model can be a JK or a JL, because both were sold for a while. The JL has a much newer interior and screen, but the surest way to confirm the generation is the VIN."],
      ["tip", "Rubicon means the real off-road version: front and rear locking differentials and a lower crawl ratio. If you don't go off-road, a Sahara is more comfortable on the road and usually cheaper."],

      ["h2", "2. Known problems on a used Wrangler"],
      ["ul", [
        "«Death wobble»: a violent, sudden shake of the front wheels after hitting a bump or pothole at speed. It usually comes from worn suspension or steering parts, or lift kits and big tyres. Jeep handed out a new steering damper for free on the new Wrangler as its fix.",
        "Oil leaks from the oil cooler / filter housing: on the 3.6 Pentastar this plastic housing sits on top of the engine and can crack or lose its seals with heat, leaking oil or mixing oil with coolant. It is more common on older engines, and fixing it means removing part of the intake.",
        "Check-engine light: some owners needed a new oil pump, with code P06DD. Have the inspector read the computer.",
        "Manual gearbox on the JK: on a manual, check the gear lever for excess play, because a failing shifter bushing can leave you stranded.",
        "High fuel use, wind noise at speed and a firm ride. That is the Wrangler's nature, not a fault, but you should be fine with it.",
      ]],

      ["h2", "3. Recalls and the VIN"],
      ["p", "In the US about 18,000 JL Wranglers from model years 2018 and 2019, built between May and August 2018, were recalled because the front track bar bracket weld could be in the wrong place and separate from the frame, affecting steering. The fix is free at the dealer."],
      ["p", "To check any car, give the VIN to a Jeep dealer in the UAE and ask whether any campaigns are open and whether they were done. If the car came from the US or Canada, our VIN check can also show recalls."],
      ["cta", { text: "Have the VIN? Check it for free to see the model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],

      ["h2", "4. What to check before you buy"],
      ["ol", [
        "Drive it on a road with bumps at 70–90 km/h and feel the steering: any strong shake or pull to one side needs a suspension check.",
        "Look underneath: dents in the chassis, axles or fuel tank mean hard off-road use. Look for sand or rust too.",
        "Ask about modifications: lift, big tyres, bumpers or a winch. Good work does no harm, but cheap work brings steering and gearbox problems and can affect warranty and insurance.",
        "Open the bonnet and look around the oil filter housing on top of the engine, and under the car where the engine meets the gearbox, for oil.",
        "Test the 4x4: switch between 2H, 4H and 4L, and on a Rubicon try the locking differentials and the sway-bar disconnect.",
        "Check the removable roof, its edges and the floor for signs of water, and on a soft top try all the zips and doors.",
        "Ask for the service history, and have it inspected at the dealer or a garage that knows Jeeps, with a computer scan.",
      ]],
      ["tip", "If the Wrangler is lifted with big tyres, ask the seller about the original parts. Sometimes they come with the car, which helps if you want to return it to stock or sell it later."],

      ["h2", "5. GCC or imported?"],
      ["p", "Most Wranglers listed with us are GCC spec: 21 of 38, plus 6 American, 3 Canadian and one European, with the rest not stating the spec. A GCC car is built for our heat and its history is usually with the dealer here. An import can be cheaper, but find out why it was sold abroad: accident, flood or an insurance write-off."],
      ["cta", { text: "Want the difference in detail and how to confirm the spec?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],

      ["h2", "6. Jeep Wrangler prices on CarsUAE now"],
      ["p", "These are real figures from the Wrangler ads on our site today, 38 cars with a clear price. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 55,000.",
        "2017 and older (JK): 16 cars, mostly between AED 33,000 and 47,000, median about 41,500.",
        "2018 to 2020: 12 cars, mostly between AED 52,000 and 65,500, median about 63,000.",
        "2021 to 2023: 7 cars, from AED 65,000 to 140,000, median about 128,000.",
        "2024 and newer: 3 cars, from AED 128,000 to 230,000.",
      ]],
      ["p", "Price depends a lot on the version (Rubicon costs more than Sport and Sahara), the engine, the number of doors, modifications and mileage. The big jump in price starts with 2021 models."],
      ["tip", "If a Wrangler is much cheaper than others of the same year and mileage, ask why before you transfer any deposit."],
      ["cta", { text: "Browse every Jeep Wrangler listed now and contact the seller directly.", href: "/used-cars/jeep/رانجلر", label: "Wranglers for sale" }],
    ],
  },
  "used-land-rover-defender-buying-guide": {
    title: "Used Land Rover Defender for sale in the UAE: buying guide and prices, 2020 to 2026",
    description: "Buying a used Land Rover Defender in the UAE? 90 vs 110 vs 130, the engines, known faults and recalls, what to check before you pay, and Defender prices on CarsUAE now.",
    body: [
      ["p", "The new Defender has become one of the most wanted 4x4s in the UAE: it looks different, it goes off-road and it is comfortable on the road. On CarsUAE it is the second most listed Land Rover after the Range Rover. A used one is still expensive, though, and it has some well-known electronic faults you should know about before you pay. This guide covers the versions, the known problems, what to check and current prices on our site."],

      ["h2", "1. Old or new Defender?"],
      ["ul", [
        "The classic Defender (until about 2016): the old boxy truck. Simple and strong off-road, but without modern comfort. Its best-known problems are chassis rust (the rear crossmember first) and water leaking into the cabin around the windscreen and roof.",
        "The new Defender L663 (from model year 2020): revealed in September 2019 and a completely different car, with an aluminium body, air suspension on most versions and modern screens and tech. Most of our listings are this one.",
      ]],
      ["p", "So a «used Defender» in our market today usually means the L663. Of the 40 Defenders listed with us, only one is a 2016; the rest are 2020 or newer."],

      ["h2", "2. 90, 110 or 130?"],
      ["ul", [
        "Defender 90: three doors, shorter and lighter off-road, but tighter access to the rear seats and boot.",
        "Defender 110: five doors and the most common. Five seats or seven (5+2).",
        "Defender 130: the longest, with eight seats, launched in the second half of 2022. Good for big families, but its length makes parking and some desert tracks harder.",
      ]],
      ["p", "Most engines in our market are petrol: a 2.0-litre four-cylinder turbo (P300), a 3.0-litre six-cylinder mild hybrid (P400), a 5.0-litre V8 in the stronger versions and the sporty Octa at the top. Diesels are common in Europe but rare here."],
      ["tip", "Don't trust the badge on the back to tell you the engine. Ask the dealer with the VIN or check the dealer's spec sheet."],

      ["h2", "3. Known faults on the new Defender"],
      ["p", "The L663 does better than other Land Rovers in British reliability surveys, but the brand itself ranks at the bottom, and most owner complaints are electronic. These are the issues owners and specialist reviews mention most:"],
      ["ul", [
        "Electrics and mild hybrid: a warning light for the belt-integrated starter-generator (BSIG) or a 48V battery that doesn't charge.",
        "Gearbox: on some cars a control-module fault let the car drop back into P after selecting D, plus jerky pull-away from a stop.",
        "Air suspension: «Suspension Fault» messages or a failed compressor. Some are fixed by a software update, some need parts.",
        "Engine: cases of failed injectors, starter motors or turbos, a cracked intake manifold, and oil leaks from the plastic oil filter housing on some six-cylinder engines.",
        "Screen and electronics: the screen going black, steering-wheel buttons not responding and dead key fobs.",
        "Body and interior: cracked windscreens, noises from doors and speakers, and clunks from the front control arms on rough roads.",
      ]],

      ["h2", "4. Recalls and the VIN"],
      ["p", "Land Rover has issued several recalls on the new Defender, including the water pump pulley belt, exhaust downpipe fixings, the front seat belt pretensioner tube, the oil filter housing and anti-theft security updates. In the US there is also a recall for 2020 and 2021 six-cylinder models because the engine control module could switch off while driving."],
      ["p", "The easiest check: give the VIN to a Land Rover dealer in the UAE and ask whether any campaigns are open and whether they were done. Recall work is free. If the car came from the US, our VIN check can also show recalls."],
      ["cta", { text: "Have the VIN? Check it for free to see the model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],

      ["h2", "5. What to check before you buy"],
      ["ol", [
        "Start the car cold and look at the dashboard: any warning light (battery, suspension or engine) needs an answer.",
        "Test the suspension: raise it to off-road height and lower it to access height, and check it moves smoothly. Look at the parked car to see if it leans to one side.",
        "Test the gearbox: shift between D and R a few times and pull away both gently and hard. Watch for any drop into P or judder.",
        "Try all the electronics: the screen, 360 cameras, air conditioning, seats and both keys.",
        "Look under the car for off-road damage, sand and water marks, and around the engine for oil leaks.",
        "Ask for the dealer service history and whether warranty or a service contract remains, which matters a lot at this price.",
        "Have it inspected at the dealer or a Land Rover specialist, including a computer scan with dealer equipment.",
      ]],
      ["tip", "The Defender is a desert car and many go dune bashing. If the seller says it never went off-road but the underside is scratched and dented, believe what you see, not what you hear."],

      ["h2", "6. GCC or imported?"],
      ["p", "Most Defenders listed with us are GCC spec: 24 of 40, with 6 American, 3 European and the rest unstated or from other markets. GCC cars are built for our heat, their history is usually with the local dealer, and many still have warranty because the model is new. An import may be cheaper, but check why it was sold abroad, whether it had an accident or flood damage, and whether the warranty covers it here."],
      ["cta", { text: "Want the full difference and how to check the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],

      ["h2", "7. Defender prices on CarsUAE now"],
      ["p", "These are real numbers from the Defender ads on our site today, 40 cars with a clear price. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 253,000.",
        "2020 to 2022 models: 15 cars, mostly between AED 169,000 and 203,000, median about 188,000.",
        "2023 and newer: 23 cars, mostly between AED 264,000 and 335,000, median about 288,000.",
      ]],
      ["p", "The gap between the two groups is about AED 100,000 at the median. Price depends a lot on the engine (a V8 costs far more than the four-cylinder), the body (90, 110 or 130) and whether warranty remains."],
      ["tip", "If a Defender is far cheaper than others of the same year and mileage, ask why before you transfer any deposit."],
      ["cta", { text: "Browse all Defenders listed now and contact the seller directly.", href: "/used-cars/land-rover/ديفندر", label: "Defenders for sale" }],

      ["h2", "Summary"],
      ["p", "With a budget of about AED 170,000 to 200,000, a 2020 to 2022 Defender gives you the same look and off-road ability, but check the electrics, suspension and gearbox carefully and ask for the dealer history. If you want newer with warranty, 2023 and later models start from about AED 260,000 on our site. Either way: a long test drive, a specialist inspection and a recall check with the VIN before you pay."],
    ],
  },
  "used-lexus-ls-buying-guide": {
    title: "Used Lexus LS for sale in the UAE: buying guide and prices, LS 430 to LS 500",
    description: "Buying a used Lexus LS in the UAE? LS 430 vs LS 460 vs LS 500, the known recalls, what to check in the suspension and engine, and prices of LS cars on CarsUAE now.",
    body: [
      ["p", "The Lexus LS is Lexus's flagship sedan and one of the most searched luxury cars in the UAE, mixing big-car comfort with Lexus's reputation for reliability. On CarsUAE it is one of the most listed Lexus models after the LX. Older models have become very cheap, but cheap is not always good. This guide covers the generations, the known recalls and problems, what to check before you pay and current prices on our site."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "LS 430: 2001 to 2006 models, 4.3-litre V8. The cheapest LS on the market today, with a few older LS 400s too. Solid, but now over 20 years old.",
        "LS 460 before the update: 2007 to 2012 models, 4.6-litre V8 with an 8-speed automatic. There is a long LS 460L and an LS 600h hybrid with a 5.0-litre V8.",
        "LS 460 after the update: 2013 to 2017 models, same engine and gearbox with new exterior and interior styling, plus a new F Sport version.",
        "LS 500: the new generation from the 2018 model on a new platform, with a 3.5-litre twin-turbo V6 and a 10-speed automatic, plus the LS 500h hybrid. Updated from the 2021 model.",
      ]],
      ["tip", "Don't buy on the word \"LS\" alone. Ask for the exact number (430, 460 or 500) and version (standard, long L, hybrid, F Sport) and confirm it with the VIN and the registration card."],
      ["h2", "2. Recalls to ask about"],
      ["p", "A recall means the dealer fixes the defect for free, so make sure it was done:"],
      ["ul", [
        "Valve springs on 2007-2008 LS 460 and 2008 LS 600h: recalled in 2010 because the springs could fail and stall the engine; the fix was new springs.",
        "Fuel pump on 2018-2020 LS 500 and some LS 500h: recalled in 2020 because the in-tank pump could fail and stall the car while driving.",
        "Front passenger occupant sensor on 2018-2021 LS 500 (and some hybrids): recalled in 2024 because it could misread the passenger and affect airbag deployment.",
        "There are smaller LS 500 recalls too, such as the brake booster pump on 2019 models.",
      ]],
      ["tip", "Easiest way: call the Lexus dealer with the VIN and ask about open recalls and their service history. If a recall is open, make it a condition of the sale."],
      ["cta", { text: "Have the VIN? Check it for free: model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "3. What wears out most on a used LS?"],
      ["p", "The engine and gearbox have a good reputation when the car was serviced. Owners complain most about the suspension, because the car is heavy and the parts age:"],
      ["ul", [
        "Front control arm bushings on the LS 460: among the most mentioned items. Signs are steering vibration, knocks over bumps or uneven tyre wear.",
        "Air suspension (on cars that have it): if the car sits low on one corner or shows a suspension warning, the struts or compressor are tired, and replacing them is expensive.",
        "Brakes: vibration when braking at high speed means the discs need replacing or skimming.",
        "Electronics: lots of features (cooled and massage seats, power blinds, screens), so test every button yourself.",
      ]],
      ["h2", "4. GCC or imported?"],
      ["p", "With the LS, imports outnumber GCC cars. Of the 45 LS cars on our site now: 16 US imports, only 9 GCC, 4 Japanese, 3 from other countries and 13 where the seller didn't say. An import is not bad in itself, but make sure it had no major accident or flood before it arrived, and that its parts and screen work properly in the UAE. GCC cars usually have their history at the local dealer and are easier to check."],
      ["cta", { text: "Want the difference in detail and how to check the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "5. Quick checklist before you buy"],
      ["ol", [
        "Start the engine cold and listen: ask about any odd noise or smoke from the exhaust.",
        "Test the gearbox in traffic and on the highway: shifts should be smooth with no knocks.",
        "Drive over bumps and rough road and listen to the suspension; feel for steering shake at 100 km/h and above.",
        "Leave the car parked a while and check it hasn't dropped on any corner (air suspension).",
        "Run the A/C at full cold for ten minutes, and the rear A/C if fitted.",
        "Try the seats, blinds, screen, cameras and sensors.",
        "Check the tyres: wear on one edge points to alignment or tired arms.",
        "Ask for the service record and take it to a garage to check the chassis and paint and read stored fault codes.",
      ]],
      ["h2", "6. Lexus LS prices on CarsUAE now"],
      ["p", "These are real figures from 45 LS listings on our site today. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all listings is about 23,000 AED, and the middle half sits between about 15,000 and 48,000 AED.",
        "2006 and older (LS 430 and a few LS 400): 15 cars, 8,000 to 33,000 AED, median about 15,000.",
        "2007 to 2012 (LS 460 before the update): 12 cars, 11,000 to 33,000 AED, median about 20,500.",
        "2013 and 2014 (LS 460 after the update): 12 cars, 33,000 to 79,500 AED, median about 47,500.",
        "2018 and newer (LS 500): 6 cars, 90,000 to 160,000 AED, median about 131,000.",
      ]],
      ["p", "So with a budget of 20,000 you can find a pre-update LS 460, but keep part of the budget for suspension and servicing. With around 50,000 you reach the post-2013 look. Prices within the same year vary a lot with specs, mileage and version (standard, L or hybrid)."],
      ["tip", "If an LS is far cheaper than others of the same year, ask why before sending any deposit: accident, flood, failed suspension or a rebuilt engine."],
      ["cta", { text: "Browse every Lexus LS listed now and contact the seller directly.", href: "/used-cars/lexus/ls", label: "Lexus LS for sale" }],
      ["h2", "Summary"],
      ["p", "The Lexus LS gives you big-car luxury at a sensible used price, especially the LS 460. Choose the generation by budget, confirm the recalls with the VIN and check the suspension carefully, since it is the costliest part. With a service record, a long test drive and a garage inspection before you pay, you can buy with peace of mind."],
    ],
  },
  "used-gmc-sierra-buying-guide": {
    title: "Used GMC Sierra for sale in the UAE: buying guide and prices, 2007 to 2025",
    description: "Buying a used GMC Sierra in the UAE? Generations since 2007, lifter and 8-speed gearbox issues, the 6.2 V8 recall, what to check, and Sierra prices on CarsUAE now.",
    body: [
      ["p", "The GMC Sierra is one of the most traded pickups in the UAE: for work, desert trips, towing a boat or caravan, or simply a big, strong daily truck. On CarsUAE it is the most listed pickup right now. But a used Sierra varies a lot by generation, engine and gearbox, and there are known issues worth knowing before you pay. This guide covers the generations you will find, the known problems, what to check and current prices on our site."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "GMT900 (2007 to 2013 models): the cheapest Sierra on the market. 5.3 and 6.2 litre V8s, with a 6-speed automatic on most later trucks. Simple, with parts easy to find, but these trucks are old now.",
        "K2XX (2014 to 2018 models): new EcoTec3 engines and a front-end and lighting update for 2016. The 8-speed automatic arrived on the 6.2 during the 2015 model year and spread from 2016; others kept the 6-speed. The Denali gained Magnetic Ride Control in 2015.",
        "Fourth generation T1XX (from the 2019 model): bigger and newer, launched with the off-road AT4. The 10-speed automatic spread from 2020. A major 2022 update changed the front end, cabin and screens and added the AT4X and Denali Ultimate.",
      ]],
      ["tip", "\"Sierra\" in an ad can mean the regular 1500 or the heavy-duty 2500HD and 3500HD. Heavy-duty trucks price and run differently, so ask the seller and check the registration and VIN."],
      ["h2", "2. Lifter problems on the 5.3 and 6.2 V8"],
      ["p", "The best-known issue on GM V8s. These engines shut off some cylinders under light load to save fuel (AFM on older engines, DFM on the L84 from 2019). GM itself issued service bulletins about lifter failures on 2007–2013 and 2014–2018 Sierra and Silverado trucks, and on some 2020–2022 trucks depending on build date."],
      ["ul", [
        "Symptoms: ticking from the engine, rough idle, or a check-engine light with a misfire code.",
        "Not every truck will fail, but the repair is costly because the engine has to be opened.",
        "Ask whether the lifters were already replaced, and ask for the invoice if so.",
      ]],
      ["h2", "3. The 8-speed gearbox and the 6.2 recall"],
      ["ul", [
        "8-speed automatic (roughly 2015 to 2019): many owners reported shudder and harsh shifts, especially between 25 and 80 km/h. GM issued service bulletins, mostly switching to a new transmission fluid, and there is a US class action over this gearbox. Test it well in traffic and at medium speed.",
        "6.2 V8 (L87) recall: in 2025 GM recalled 2021–2024 Sierra 1500, Yukon, Silverado and Tahoe models with the 6.2 over manufacturing defects in the crankshaft or connecting rods that can cause engine failure. The dealer inspects the engine and repairs or replaces it if needed.",
      ]],
      ["tip", "Buying a 2021–2024 Sierra with the 6.2? Call the dealer with the VIN and ask whether the recall was done. If not, make it a condition of the sale."],
      ["cta", { text: "Have the VIN? Check it free for model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "4. GCC or imported?"],
      ["p", "Most Sierras listed on our site are GCC spec: 37 of 54. There are 5 US imports, a few from Canada and elsewhere, and 10 where the seller did not state the specs. GCC trucks are built for our heat and usually have dealer history here. An imported pickup may have done heavy work or been in an accident or flood abroad, so check its history before a clean look wins you over."],
      ["cta", { text: "Want the details and how to confirm a car's specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "5. Quick pickup checklist before you buy"],
      ["ol", [
        "Start the engine cold and listen: ask about any steady ticking (lifters).",
        "Test the gearbox in traffic and at 40 to 80 km/h, feeling for shudder or harsh shifts.",
        "Look at the bed: deep scratches, dents or signs of heavy loads mean the truck has worked.",
        "Check the tow hitch and wiring: heavy towing wears the gearbox and brakes faster.",
        "On 4x4 trucks, try 4H and 4L and make sure the lights come on and go off correctly.",
        "Look underneath: frame rust, oil leaks, or lots of sand from desert driving.",
        "Run the AC at full cold for ten minutes and test the screen and cameras.",
        "Ask for the service history and have a garage check the engine and read stored codes.",
      ]],
      ["h2", "6. GMC Sierra prices on CarsUAE now"],
      ["p", "These are real numbers from 54 Sierra ads on our site today. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all ads is about AED 62,000, and the middle half sit between about AED 46,000 and 94,000.",
        "2013 and older (GMT900): 10 trucks, AED 18,500 to 55,000, median about 31,500.",
        "2014 to 2018 (K2XX): 21 trucks, the biggest group, AED 37,000 to 85,000, median about 59,000.",
        "2019 to 2021 (fourth generation before the update): 13 trucks, mostly AED 85,000 to 95,000, median about 90,000.",
        "2022 and newer (after the update): 10 trucks, AED 94,000 to 255,000, median about 137,000.",
      ]],
      ["p", "So with around AED 60,000 you will find good 2014–2018 options, but check the lifters and gearbox. If you can reach AED 90,000, you enter the fourth generation. Prices within the same year vary a lot by trim (SLE, SLT, AT4, Denali), engine and mileage."],
      ["tip", "If a Sierra is far cheaper than others of the same year and trim, ask why before you transfer any deposit: a rebuilt engine, an accident, or a truck that did heavy work."],
      ["cta", { text: "Browse every GMC Sierra listed now and contact the seller directly.", href: "/used-cars/gmc/سييرا", label: "Sierra for sale" }],
      ["h2", "Bottom line"],
      ["p", "The Sierra is a strong, comfortable pickup and worth it, but choose the generation for your budget and check three things in particular: engine noise (lifters), gearbox smoothness, and whether recalls were done. With a service history, a long test drive and a garage check before you pay, you can buy with confidence."],
    ],
  },
  "used-mercedes-e-class-buying-guide": {
    title: "Used Mercedes E-Class for sale in the UAE: buying guide and prices, 2010 to 2023",
    description: "Buying a used Mercedes E-Class in the UAE? W212 vs W213, known gearbox, engine-mount and suspension issues, what to check, and E-Class prices on CarsUAE now.",
    body: [
      ["p", "The Mercedes E-Class is the sedan that mixes luxury with everyday use: smaller and cheaper to run than an S-Class, and more upmarket than most ordinary cars. That is why you see so many on the UAE used market, from 2010 cars at small-car prices to 2022 models that still hold their value. This guide covers the generations you will find, the known issues of each, what to check before you pay and current prices on CarsUAE."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "W212 (launched in 2009, roughly 2010 to 2016 models): the cheapest E-Class on the market. A major update around the 2014 model changed the bumpers and lights. Common versions are the E250, E300 and E350, plus the V8 E500 (E550 in the US) and the E63 AMG, with a 7-speed automatic.",
        "W213 (roughly 2017 to 2023 models): the most listed generation on our site. A newer cabin with big screens and a 9-speed automatic. Common versions are the E200 and E300 with a 2.0 turbo four-cylinder, the six-cylinder E450 and E53 AMG, and the V8 E63 AMG. It was updated around the 2021 model.",
        "W214 (from the 2024 model): the new generation, still rare on the used market.",
      ]],
      ["tip", "The badge on the boot does not always tell you the engine. Some owners change badges or fit an AMG look to a regular version. Confirm the engine and year from the registration and the VIN."],
      ["h2", "2. Known issues on the W212"],
      ["p", "The W212 is generally tough, but these are now older cars. The points specialists mention most:"],
      ["ul", [
        "Engine and gearbox mounts: vibration through the steering or the car while stopped in D usually means worn mounts, and they are best replaced together.",
        "Gearbox: delayed engagement after the car has been parked a while, or harsh shifts. Sometimes the cause is the gearbox control unit rather than the gearbox itself; have a specialist check it.",
        "Air suspension: on versions that have it, such as some V8s, the compressor and rear air springs can wear out.",
        "Small repeat faults: wiper motor, window motors or regulators, dashboard rattles and faded wood trim.",
        "Recalls: some W212 models had campaigns, including airbag recalls. Check them with the VIN.",
      ]],
      ["h2", "3. What to watch on the W213"],
      ["ul", [
        "Air suspension (Air Body Control): standard on AMG models and optional on others. Repairs are expensive, so if the car has it, check that it sits level.",
        "Engine: some buying guides mention a possible piston problem on some early E300s. Have the garage check the engine and read stored faults.",
        "Brakes and screen: some owners report juddering brakes and glitchy infotainment. Test the brakes from speed and try the screen, cameras and every feature.",
        "Recalls: Mercedes ran campaigns on some early W213 cars, including a software update for a loss-of-power issue. Ask the dealer with the VIN.",
      ]],
      ["tip", "Before paying any deposit, take the car to a garage that knows Mercedes and have them scan every control unit, not just the engine. Hidden fault codes show up there."],
      ["cta", { text: "Got the VIN? Check it free to see model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "4. GCC or imported?"],
      ["p", "About half the E-Class cars on our site are GCC spec: 23 of 48. The rest include imports from the US (5), Korea (5) and Japan (4), plus a few where the seller did not state the specs. GCC cars are built for our heat (stronger cooling and air conditioning) and their history is usually with the local dealer. Imports can be cheaper, but check their history abroad: accidents, flood damage or a rolled-back odometer, and ask why the price is lower."],
      ["cta", { text: "Want the full difference and how to confirm the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "5. Quick checklist before you buy"],
      ["ol", [
        "Start the car cold and listen to the first few seconds. Ask about any ticking or odd noise.",
        "Drive it in traffic and on the highway, and check the gearbox shifts smoothly with no knocks.",
        "Stop in D with your foot on the brake and feel for strong vibration in the steering or seat.",
        "Run the air conditioning at full cold for ten minutes. In our summer this matters most.",
        "Try every window, the wipers, cameras, electric seats and the screen.",
        "Check the wheels and tyres, and look underneath for oil leaks.",
        "Ask for the service history. A car with dealer or specialist records is worth more than one without.",
      ]],
      ["h2", "6. Mercedes E-Class prices on CarsUAE now"],
      ["p", "These are real figures from 46 E-Class listings on our site today with a stated price. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median asking price across all listings is about AED 67,500, and the middle half sit between about AED 36,500 and 104,000.",
        "2010 to 2016 models (W212): 13 cars, from AED 17,000 to 45,000, median about 28,000.",
        "2017 to 2020 models (W213 before the update): 26 cars, mostly between AED 61,000 and 116,000, median about 79,000.",
        "2021 and 2022 models (updated W213): 6 cars, from AED 98,000 to 180,000, median about 107,500.",
      ]],
      ["p", "Note the big gap between generations: a W213 asks almost three times the price of a W212. Under about AED 45,000 your choice is a W212, and keep part of the budget for maintenance. From about AED 60,000 up you will find good W213 options."],
      ["tip", "If an E-Class is far cheaper than others of the same year and mileage, ask why before sending any deposit. A very low price on a German car usually means a repair is waiting."],
      ["cta", { text: "Browse every Mercedes E-Class listed now and contact the seller directly.", href: "/used-cars/mercedes-benz/الفئة-e", label: "Mercedes E-Class for sale" }],
      ["h2", "Summary"],
      ["p", "The E-Class is a good choice if you want Mercedes luxury with lower running costs than an S-Class. The W212 gives you a Mercedes for the price of a small car, but check the mounts and gearbox carefully. The W213 is newer and more comfortable, and the most common on the market now. Either way: service history, a long test drive, a VIN check and a specialist garage before you pay."],
    ],
  },
  "used-mercedes-s-class-buying-guide": {
    title: "Used Mercedes S-Class for sale in the UAE: buying guide and prices, 2007 to 2025",
    description: "Buying a used Mercedes S-Class in the UAE? The W221, W222 and W223 generations, air suspension and electrical issues, what to check, and S-Class prices on CarsUAE now.",
    body: [
      ["p", "The Mercedes S-Class is the classic luxury car for many people in the UAE: comfort, quiet and technology ahead of its time. The good news is that used ones lose value quickly, so you can find an S-Class for the price of an ordinary new car. That is exactly the catch: cheap to buy, expensive to fix. This guide covers the generations you will find, what to check before you pay and current prices on CarsUAE."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "W221 (roughly 2007 to 2013 models): the cheapest on the market. Best known as the S350 and S500 (S550 in the US), plus the V12 S600 and the S63 and S65 AMG. From around the 2010 model there was also the S400 Hybrid, the first hybrid S-Class.",
        "W222 (2014 to 2020 models): the most listed generation on our site. Newer styling, a rich cabin and big screens. It was updated around 2017, and from the 2018 model the engines changed: the S450 with a turbo V6 and the S560 with a 4.0 turbo V8 replaced the older S550/S500.",
        "W223 (from the 2021 model): the current generation, with larger screens, more driver assistance and mild-hybrid engines such as the S500 and S580, plus plug-in hybrid versions.",
      ]],
      ["tip", "Don't judge the year by the looks. Some owners fit newer bumpers and lights, or a Maybach look, to an older car. The real model year is on the registration and in the VIN."],
      ["h2", "2. Air suspension: check it first"],
      ["p", "Most S-Classes ride on air suspension (Airmatic), which gives them their smoothness. On the W221 in particular, the best-known complaint is leaking air struts or a tired compressor. In our heat the compressor works harder, so this check matters."],
      ["ul", [
        "Look at the car parked on level ground: if one side sits lower, there is probably a leak.",
        "If you can, see it in the morning after it has stood overnight. A car that sinks overnight has a problem.",
        "Raise the car with the button and see whether it lifts quickly with no warning message.",
        "Listen to the compressor: long, loud runs are a sign of wear or a leak.",
      ]],
      ["p", "Some versions have a more complex active suspension (ABC on older generations and some V12s, Magic Body Control on some W222s). These ride even better but cost more to repair, so ask the seller which suspension the car has."],
      ["h2", "3. Engine, gearbox and electrics"],
      ["ul", [
        "Engine: start it cold and listen to the first seconds. A rattle at start-up can point to the timing chain, a known issue on some W221 V8 engines.",
        "Gearbox: on the test drive, check that shifts are smooth. Harsh or late upshifts are a known complaint on some early W221s.",
        "Electrics: the S-Class is full of electronics. Try everything: the screen, cameras, seats and massage, soft-close doors, blinds, rear climate and the power boot. Electrical repairs on this car take time and money.",
        "Underneath: look for oil leaks around the engine and gearbox, and listen for knocks over bumps.",
        "Service history: records from the dealer or a Mercedes specialist make a big difference. A car with no history deserves a lower price.",
      ]],
      ["tip", "Before paying any deposit, take the car to a garage that knows Mercedes and have them read the computer with a diagnostic tool and check the suspension. The inspection costs far less than the first repair."],
      ["h2", "4. Recalls and the VIN"],
      ["p", "Mercedes has issued recalls on some S-Class models, including the 2018 and 2019 S560 and some W223 cars. The easiest way to check: take the VIN and ask a Mercedes dealer in the UAE whether any campaigns are open on the car and whether they were done. If the car came from the US, you can see recalls in our VIN check."],
      ["cta", { text: "Have the VIN? Check it for free and see the model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "5. GCC or imported?"],
      ["p", "About half the S-Classes listed with us are GCC spec: 20 of 39, with most of the rest imported from the US (7) or Japan (6). A GCC car is built for our climate and its history is usually with the local dealer. An import can be cheaper, but check its history abroad: accidents, flooding or a rolled-back odometer. And ask why it costs less than a GCC car."],
      ["cta", { text: "Want the full difference and how to confirm the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "6. Mercedes S-Class prices on CarsUAE now"],
      ["p", "These are real figures from 39 S-Class listings on our site today with a clear price. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all listings is about AED 67,000, and half the cars sit between AED 48,500 and 92,500.",
        "2013 and older (W221): 5 cars, AED 19,500 to 36,000, median about 28,000.",
        "2014 to 2017 (W222 before the update): 23 cars, mostly AED 49,000 to 76,500, median about 60,000.",
        "2018 to 2020 (updated W222): 6 cars, AED 90,000 to 195,000, median about 92,500.",
        "2021 and newer (W223): 5 cars, AED 215,000 to 485,000, median about 220,000.",
      ]],
      ["p", "Note the jump between generations: a W223 asks more than twice the price of an updated W222. If you want S-Class luxury on a sensible budget, the W222 is the middle choice; keep part of your budget for maintenance."],
      ["tip", "If an S-Class is far cheaper than others of the same year and mileage, ask why before sending any deposit. A very low price on a luxury car usually means a repair is waiting for you."],
      ["cta", { text: "Browse every Mercedes S-Class listed now and contact the seller directly.", href: "/used-cars/mercedes-benz/الفئة-s", label: "Mercedes S-Class for sale" }],
      ["h2", "Summary"],
      ["p", "With around 30 thousand, a W221 gives you luxury for the price of a small car, but it is an old car that needs a careful check of the suspension and engine. If you can reach 50 to 75 thousand, a 2014 to 2017 W222 is the most common choice on the market. 2018 and later cars are newer with new engines. Either way: service history, a long test drive and an inspection at a specialist before you pay."],
    ],
  },
  "used-range-rover-buying-guide": {
    title: "Used Range Rover for sale in the UAE: buying guide and prices, 2013 to 2025",
    description: "Buying a used Range Rover in the UAE? The L322, L405 and L460 generations, air suspension and engine issues, what to check, and Range Rover prices listed on CarsUAE now.",
    body: [
      ["p", "The Range Rover is one of the most wanted luxury cars in the UAE, and it is the most listed Land Rover model on CarsUAE. It looks the part, it is comfortable on the motorway and it can still go into the desert. But a used one needs a careful buyer: the purchase price can be reasonable, while air suspension or engine repairs are expensive. This guide covers the generations you will find, the best-known problems, what to check and current prices on our site."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "Third generation L322 (roughly 2002 to 2012): the cheapest on the market, but old, with more electrical and suspension faults.",
        "Fourth generation L405 (roughly 2013 to 2021 models): lighter aluminium body and a newer cabin. In our listings it is mostly petrol, best known with the 5.0 supercharged V8, plus 3.0 supercharged V6 versions. A major update arrived around the 2018 model with new lights and screens.",
        "Fifth generation L460 (from the 2022 model): revealed in October 2021, with cleaner styling, a bigger screen, a 4.4 twin-turbo V8, mild-hybrid six-cylinder engines and plug-in hybrid versions, in standard and long wheelbase.",
      ]],
      ["p", "In Europe many L405s are diesels (such as the SDV8 and TDV6), which have their own issues. Diesels are rare in our market, so if you find an imported diesel, ask for its full service history."],
      ["tip", "Don't judge the year by the looks. Some owners fit newer lights or bumpers to an older L405. The real model year is on the registration and in the VIN."],
      ["h2", "2. Air suspension: the first thing to check"],
      ["p", "The Range Rover rides on air suspension, which gives it its comfort and lets it rise and lower. The best-known complaint on used cars is a failed compressor or leaking air springs, and in our heat the compressor works harder, so check it well."],
      ["ul", [
        "Try every ride height: normal, raised off-road and the low access height. It should move smoothly with no warning message.",
        "Look at the car standing: if it leans to one side or sits low at the front or rear, there is probably a leak.",
        "If you can, see it in the morning after standing overnight. A car that drops overnight has a problem.",
        "Listen to the compressor: if it runs a lot or for long, it is tired or there is a leak.",
      ]],
      ["h2", "3. Engine, gearbox and electrics"],
      ["ul", [
        "Engine: start it cold and listen for ticking or chain noise in the first seconds. Look under the car and around the engine for oil leaks.",
        "Service history: a Range Rover does not forgive late oil changes. A dealer or specialist record makes a big difference to price and peace of mind.",
        "Electrics: older generations are known for warning lights that come and go and electronic faults. Test everything: screen, cameras, seats, rear climate, sunroof and powered tailgate.",
        "Bonnet: a 'bonnet open' warning when it is closed is a known fault on some cars and needs fixing.",
        "Leaks: check the sunroof, tailgate and rear lights for water or damp.",
        "Underneath: Range Rovers go off-road, so look for underbody knocks or rust, and listen for knocks over bumps from suspension arms or bushes.",
      ]],
      ["tip", "A used Range Rover is the car most worth a full inspection at a garage that knows Land Rover, with a dealer-level diagnostic scan. If you can buy it with an extended warranty, that helps a lot."],
      ["h2", "4. Recalls and the VIN"],
      ["p", "Land Rover has issued recalls on the Range Rover in recent years, including on the new L460. The easiest way to check: take the VIN and ask the Land Rover dealer in the UAE whether any campaigns are open on the car and whether they were done. If the car was imported from the US, you can see recalls with our VIN check."],
      ["cta", { text: "Have the VIN? Check it free for the model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "5. GCC or imported?"],
      ["p", "Most Range Rovers on our site are GCC spec: 43 of 56 are listed as GCC. GCC cars are built for our heat, usually have their history with the local dealer and sometimes still carry a warranty or service contract. Imports can be cheaper, but find out why the car was sold abroad and whether it had an accident or flood damage, and check the suspension and electrics even more carefully."],
      ["cta", { text: "Want the full difference and how to check the specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "6. Range Rover prices on CarsUAE now"],
      ["p", "These are real figures from the Range Rover listings (the main model, not Sport or Velar) on our site today, 56 cars with a clear price. They are asking prices, not final sale prices:"],
      ["ul", [
        "The median across all listings is about AED 64,000.",
        "2012 and older: 6 cars, mostly AED 29,000 to 40,000, median about 31,500.",
        "2013 to 2017: 28 cars, mostly AED 40,000 to 60,000, median about 49,000.",
        "2018 to 2021: 7 cars, AED 66,000 to 105,000, median about 85,000.",
        "2022 and newer (new generation): 15 cars, mostly AED 356,000 to 550,000, median about 395,000.",
      ]],
      ["p", "Note the big gap between the fourth and fifth generations: the L460 asks about four times the price of a 2018 to 2021 L405. For Range Rover luxury on a sensible budget the L405 is the choice, but keep part of the budget for maintenance."],
      ["tip", "If a Range Rover is far cheaper than cars of the same year and mileage, ask why before you transfer any deposit. An unusually low price on this car usually means a repair is waiting."],
      ["cta", { text: "Browse every Range Rover listed now and contact the seller directly.", href: "/used-cars/land-rover/رينج-روفر", label: "Range Rover for sale" }],
      ["h2", "Summary"],
      ["p", "With around AED 50,000, a 2013 to 2017 L405 gives you luxury for the price of an ordinary car, but check the air suspension and engine well and set money aside for maintenance. With AED 80,000 to 100,000, 2018-on cars after the update are newer and nicer. The new generation from 2022 is for those who want the latest with a big budget. Either way: service history, a long test drive and a specialist inspection before you pay."],
    ],
  },
  "used-nissan-altima-buying-guide": {
    title: "Used Nissan Altima for sale in the UAE: buying guide and prices, 2013 to 2025",
    description: "Buying a used Nissan Altima in the UAE? The generations, how to check the CVT, the hood latch recall, GCC vs imported, and Altima prices listed on CarsUAE now.",
    body: [
      ["p", "The Altima is one of the most common sedans on UAE roads: comfortable, easy on fuel and sensibly priced used. That is why it is one of the most listed models on CarsUAE and a first choice for many people looking for a commuter or family car. But not every Altima is the same: there are different generations, GCC and imported cars, and a CVT gearbox you need to know how to check. This guide covers what to choose, what to check and current prices on our site."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "Fifth generation (2013 to 2018 models): mostly the 2.5-litre four-cylinder, with a few 3.5-litre V6 cars. Restyled front and rear around the 2016 model. The cheapest Altima on the market now.",
        "Sixth generation (from 2019): new, wider and lower body, a direct-injection 2.5-litre, and versions with the more powerful 2.0-litre VC-Turbo. Some US cars have all-wheel drive.",
        "Latest update (2023 models on): launched in the Middle East in March 2023 with a new front and newer screen, in S, Sport, SV and SL grades. The 188 hp 2.5-litre is available in every grade, the 248 hp 2.0 VC-Turbo only in the SL, all with the Xtronic CVT.",
      ]],
      ["tip", "Don't judge the year by the looks. Some owners fit newer bumpers or lights. The real model year is on the registration and in the VIN."],
      ["h2", "2. The CVT: the most important thing to check"],
      ["p", "The Altima has a continuously variable transmission (CVT), not a conventional stepped automatic. It saves fuel and is smooth in traffic, but it is the most common complaint from owners of older Altimas, especially with heat, traffic and high mileage. In the US, class actions over Nissan CVTs ended with an extended transmission warranty for 2013 to 2018 Altimas there. That extension is US-only and has mostly run out, but it shows the gearbox deserves a careful check."],
      ["ul", [
        "Start the car cold and drive it both in traffic and on the highway.",
        "Watch for judder at light throttle, hesitation when you press the pedal, or the engine revving without the car picking up speed.",
        "Listen for a whine that rises with speed.",
        "Ask when the transmission fluid was last changed and where. A dealer service record makes a big difference.",
        "Have a garage scan the computer for stored transmission codes.",
      ]],
      ["tip", "If the seller says the gearbox was replaced or repaired, ask for the invoice. A dealer-replaced gearbox can be a plus, but only with proof."],
      ["h2", "3. Hood latch recall on 2013 to 2018 models"],
      ["p", "In 2020 Nissan announced a US recall (NHTSA campaign 20V315) covering about 1.8 million 2013 to 2018 Altimas. The secondary hood latch can corrode and stick open, so if the primary latch is released by mistake the hood can open while driving. The free fix was a stronger spring in the hood release lever, a warning label and instructions for greasing the latch."],
      ["p", "If the Altima is a US import from these years, check the VIN for this recall. For a GCC car, ask a Nissan dealer about open campaigns on the VIN. On the test drive, open and close the hood and make sure both latches hold."],
      ["cta", { text: "Have the VIN? Check it free for model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "4. What else to check on a used Altima"],
      ["ul", [
        "Air conditioning: run it at full and let it work for a while. A weak AC here means costs soon.",
        "Body and paint: Altimas often serve as daily commuters, so check bumpers and doors for repaint or colour differences.",
        "Mileage: compare it with the car's age and with wear on the seats, steering wheel and pedals.",
        "Underneath: look for oil leaks or impact marks.",
        "Electronics: screen, camera, sensors and, on higher grades, driver aids such as ProPILOT.",
        "Accident and flood history: especially for imports, ask for a vehicle history report.",
      ]],
      ["cta", { text: "Take the full checklist with you when you go to see the car.", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],
      ["h2", "5. GCC or imported?"],
      ["p", "Most Altimas listed on CarsUAE right now are US imports, with fewer GCC cars, and in our listings the median GCC Altima asks clearly more than the US ones. GCC cars are built for our climate, usually have dealer history here and are easier to resell. Imports are cheaper and can be a good deal, but find out why the car was sold abroad: accident, flood, and is the mileage genuine?"],
      ["cta", { text: "Want the full difference and how to confirm specs?", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "6. Nissan Altima prices on CarsUAE now"],
      ["p", "These are real figures from the Altima listings on our site today (52 cars with a price). They are asking prices, not final sale prices:"],
      ["ul", [
        "Median of all listings: about AED 32,000.",
        "2013 to 2015 models: 8 cars, AED 9,500 to 13,500, median about 12,000.",
        "2016 to 2018 models: 11 cars, AED 14,000 to 26,500, median about 18,000.",
        "2019 to 2022 models: 26 cars, mostly AED 32,000 to 43,000, median about 35,500.",
        "2023 and newer: 7 cars, mostly AED 47,000 to 58,500, median about 53,000.",
        "By specs: median about AED 32,000 for US cars and about AED 45,000 for GCC cars.",
      ]],
      ["p", "Note the jump between 2018 and 2019: the sixth generation asks roughly double the fifth. The final price depends on mileage, condition, grade and accident history."],
      ["tip", "If an Altima is far cheaper than cars of the same year and mileage, ask why before you send any deposit, and read our guide to scam warning signs."],
      ["cta", { text: "Browse every Nissan Altima listed now and contact the seller directly.", href: "/used-cars/nissan/التيما", label: "Nissan Altima for sale" }],
      ["h2", "Bottom line"],
      ["p", "Under AED 20,000, a 2016 to 2018 Altima is a practical commuter, but focus on the gearbox and confirm the hood recall. With AED 35,000 to 45,000, the 2019-on sixth generation gives you a newer design and more safety. For the newest, go for 2023-on cars after the update. Either way: service record, a long test drive and an inspection before you pay."],
    ],
  },
  "used-lexus-lx-buying-guide": {
    title: "Used Lexus LX for sale in the UAE: buying guide and prices, LX 470 to LX 600",
    description: "Buying a used Lexus LX in the UAE? LX 470 vs LX 570 vs LX 600, the recalls, what to check before you pay, and the prices of LX cars listed on CarsUAE now.",
    body: [
      ["p", "The Lexus LX is the luxury sibling of the Land Cruiser: almost the same tough base, with more comfort and equipment, which is why you see so many on UAE roads and in the desert. It is one of the most listed models on CarsUAE. Generations differ a lot and prices run from tens of thousands to half a million dirhams, so you need to know exactly what you're buying. This guide covers the generations, the recalls, what to check and current prices on our site."],
      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "LX 470: the older generation, up to about 2007 models, with a V8. Cheap, but old and usually high mileage; for desert use or hobby buyers who accept the upkeep.",
        "LX 570 before the facelift: 2008 to 2015 models, 5.7-litre V8 with a 6-speed automatic. The most common LX on the used market.",
        "LX 570 after the facelift: 2016 to 2021 models, same 5.7 V8 but with an 8-speed automatic, the big spindle grille, LED lights, a larger screen and a panoramic camera.",
        "LX 600: arrived in the UAE in early 2022 on a new, lighter platform, with a 3.5-litre twin-turbo V6 (409 hp) and a 10-speed automatic.",
        "LX 700h: a hybrid version launched in the UAE in 2025, pairing the 3.5 twin-turbo with a hybrid system. Still new and rare used.",
      ]],
      ["tip", "Some owners fit newer grilles and lights to an older LX 570. Don't go by looks: the real model year is on the registration and in the VIN."],
      ["h2", "2. V8 or twin-turbo V6?"],
      ["ul", [
        "The LX 570's 5.7 V8 is simple and proven in the Gulf, and every garage knows it. It uses more fuel.",
        "The LX 600's twin-turbo V6 is stronger, newer and lighter, but has turbos and more electronics, so repairs after warranty can cost more.",
        "On a used LX 600, check whether dealer warranty remains and for how long. It matters for peace of mind and price.",
      ]],
      ["h2", "3. LX 600 recalls you should know about"],
      ["p", "In September 2026 Al-Futtaim Automotive, with the Ministry of Economy and Tourism, announced two recalls covering 6,933 Lexus LX 500 and LX 600 vehicles made in Japan between 2021 and 2024:"],
      ["ul", [
        "Engine control software: under conditions such as full-throttle acceleration, engine output may not match approved specifications. Fix: a free software update.",
        "10-speed transmission: possible transmission damage, loss of drive or oil leaks. Fix: a free inspection and transmission control reprogramming.",
      ]],
      ["p", "Before buying a used LX 600, ask whether it has been to the dealer and both recalls are done, and ask for a service record proving it. Other markets such as the US and Australia have had further recalls on the 3.5 twin-turbo engine in some LX models, so for an imported car ask about those too and check the VIN."],
      ["cta", { text: "Have the VIN? Check it free for model year, country of manufacture and recalls where available.", href: "/vin-check", label: "VIN check" }],
      ["h2", "4. What to check on a used LX"],
      ["ul", [
        "Start it cold and listen for the first minutes: any knock, shake or odd engine noise is a reason to stop.",
        "Try every gear: shifts should be smooth with no thump or delay.",
        "Suspension: many LX 570s have hydraulic height-adjustable suspension. Try changing the height, look for a car leaning to one side when parked, and check for leaks around the shocks.",
        "Look underneath: chassis, sills and driveshaft. Dents and lots of sand mean heavy desert use.",
        "Test all electronics: screens, cameras, power and cooled seats, rear entertainment. Repairs on a luxury car are not cheap.",
        "Run the front and rear air conditioning at maximum and make sure it cools well.",
        "Ask for the service history, ideally from the dealer, and compare mileage with the car's age.",
      ]],
      ["cta", { text: "Take the full checklist with you before you view the car.", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],
      ["h2", "5. GCC or imported?"],
      ["p", "You'll find GCC and imported (US or other) LX cars. GCC cars are built for our climate and usually have dealer history here, so they tend to cost more and resell more easily. An import may be cheaper, but check its history for accidents or flooding and whether recalls are done. Check the VIN and get a history report before comparing prices."],
      ["cta", { text: "Want the difference in detail and how to confirm it? Read our guide.", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],
      ["h2", "6. Lexus LX prices on CarsUAE now"],
      ["p", "These are real numbers from the Lexus LX ads on our site today (69 cars). They are asking prices, not final sale prices:"],
      ["ul", [
        "Median across all ads: about AED 93,000.",
        "2007 and older (LX 470): 7 cars, AED 23,000 to 39,000.",
        "2008 to 2015 (LX 570 pre-facelift): 36 cars, mostly AED 61,000 to 93,000, median about 74,000.",
        "2016 to 2021 (LX 570 facelift): 18 cars, mostly AED 168,000 to 216,000, median about 191,500.",
        "2022 and newer (LX 600): 8 cars, AED 338,000 to 565,000, median about 402,000.",
      ]],
      ["p", "Note the big jump between the pre- and post-facelift LX 570: a 2016-or-newer car asks roughly double a 2015-or-older one, so make sure the real year justifies the price. The final price depends on mileage, condition, specs and accident history."],
      ["tip", "Compare the car you like with others of the same year and similar mileage. If it's far below the market, ask why first."],
      ["cta", { text: "Browse all Lexus LX cars for sale now and contact sellers directly.", href: "/used-cars/lexus/lx", label: "Lexus LX for sale" }],
      ["h2", "Summary"],
      ["p", "Under AED 100,000, a pre-facelift LX 570 with clear service records and a clean underside is a sensible choice with a proven engine. Up to around 200,000, a 2016-on LX 570 gives you the 8-speed and newer look. For the newest, the LX 600 is stronger and more luxurious, but make sure the recalls are done and check the warranty. In every case, don't buy before an inspection."],
    ],
  },
  "used-toyota-camry-buying-guide": {
    title: "Used Toyota Camry in the UAE: which generation to choose and what to check",
    description: "Buying a used Camry in the UAE? The generations from 2012 to today, petrol vs hybrid vs V6, what to check before you pay, and how to confirm recalls.",
    body: [
      ["p", "The Camry is one of the most common cars on UAE roads, and on the used market you'll find one in almost every budget. It's practical, parts are easy to find and it's easy to resell. But because there are so many, there are good ones and tired ones, and the difference doesn't show in photos. This guide covers the generations you'll find, the engine options and a checklist before you pay."],
      ["h2", "1. Which generation will you find?"],
      ["p", "Most used Camrys for sale today come from three generations:"],
      ["ul", [
        "7th generation (2012 to 2017 models): a 2.5-litre four-cylinder, a 3.5-litre V6 and a hybrid, all automatic. The cheapest option, but most cars now have high mileage.",
        "8th generation (2018 to 2024 models): reached the GCC in 2017 on the new TNGA platform. A 2.5-litre four-cylinder or 3.5-litre V6 with an 8-speed automatic; the 2.5 hybrid uses an e-CVT and launched in the UAE in June 2018.",
        "9th generation (2025 models on): in the UAE it comes as a 2.5 petrol with an 8-speed automatic or a 2.5 hybrid with a CVT. The V6 was dropped. In the US the new Camry is hybrid-only.",
      ]],
      ["tip", "A 2025-or-newer Camry with a petrol-only engine is most likely GCC spec. If it's a hybrid said to be a US import, confirm the specs with the VIN before comparing prices."],
      ["h2", "2. 2.5 petrol, V6 or hybrid?"],
      ["ul", [
        "2.5 petrol: the most common and easiest to maintain. Suits most people's daily driving.",
        "3.5 V6: stronger and smoother but uses more fuel. Only in the 7th and 8th generations, so look at 2024 and older.",
        "Hybrid: saves fuel, especially in city traffic. Have the hybrid system and battery checked with proper equipment and ask the dealer about the battery warranty.",
      ]],
      ["p", "According to Toyota UAE's official warranty page, the hybrid battery is covered for 8 years or 160,000 km, whichever comes first, subject to servicing on the factory schedule at the dealer. Imported cars are usually not covered by the local dealer warranty, so check before you buy."],
      ["cta", { text: "Torn between hybrid and petrol? Read our guide to used hybrids in UAE heat.", href: "/blog/used-hybrid-car-uae", label: "Hybrid or petrol?" }],
      ["h2", "3. GCC or imported?"],
      ["p", "Imported Camrys (US, Canadian or others) are usually cheaper than GCC ones. Some imports had accidents or flood damage before shipping, and GCC cars have cooling and air conditioning designed for our climate. An import isn't always bad, but you need to know its history."],
      ["ol", [
        "Ask the seller for the VIN before you go to see the car.",
        "Check the VIN for country of manufacture and model year, and compare with what the seller says.",
        "For a US import, get a vehicle history report from a known provider and look for accidents, flood or mileage changes.",
        "For a GCC car, call the dealer and ask about the service history.",
      ]],
      ["cta", { text: "Check a VIN for free: model year, country of manufacture and recalls.", href: "/vin-check", label: "VIN check" }],
      ["h2", "4. Recalls: don't miss them"],
      ["p", "Like any popular car, some Camry model years have recalls. For example, in the US a fuel pump recall covered some 2018 and 2019 Camrys. A recall means the maker fixes the fault for free, so what matters is that it was done."],
      ["ul", [
        "Ask a Toyota dealer with the VIN whether any campaigns are open on the car.",
        "For a US import, the VIN check on our site shows recalls registered with the US road safety agency.",
        "An open recall isn't a reason to walk away, but have the seller fix it or factor it into the price and time.",
      ]],
      ["h2", "5. What to check on a used Camry"],
      ["p", "Do the full standard used-car inspection, plus these Camry points:"],
      ["ul", [
        "Previous use: Camrys are widely used for work, delivery and rental. Ask the seller directly, and see whether the mileage is high for the age or the seats and steering wheel are more worn than the odometer suggests.",
        "Gearbox: shifts should be smooth with no jolts or delay. A hybrid has no felt shifts, so listen for any noise or hesitation when accelerating.",
        "Air conditioning: run it at full and leave it a while. It should cool well even while parked.",
        "Paint and body: UAE sun affects paint and plastics. Colour differences between panels or uneven gaps around doors suggest repainting or repairs.",
        "Tyres and brakes: check the tyre date code (four digits on the sidewall) and wear, and listen for brake noise.",
        "Screen and buttons: test the camera, Bluetooth and every button, as electrical repairs are costly.",
        "Service history: a Camry with regular servicing at the dealer or a known garage is worth paying a bit more for.",
      ]],
      ["tip", "Don't rely on your eyes alone. Have the car inspected at an approved centre before you transfer any money, including the gearbox and accident report."],
      ["cta", { text: "Take our full step-by-step checklist with you before viewing the car.", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],
      ["h2", "6. Before agreeing on a price"],
      ["ul", [
        "Compare the same generation, trim and engine. A GLE hybrid is not an E petrol, even in the same year.",
        "A GCC car with service history costs more than an import, which is normal.",
        "If the price is far below the market, ask why before celebrating.",
        "Don't pay a deposit before you've seen and inspected the car.",
      ]],
      ["h2", "Summary"],
      ["ul", [
        "The 8th generation (2018 to 2024) is the most common, with petrol, V6 and hybrid.",
        "In the UAE the 9th generation comes in petrol and hybrid only, no V6.",
        "Check the VIN to confirm specs and recalls.",
        "Ask about previous use and service history, and inspect at an approved centre.",
      ]],
      ["cta", { text: "Looking for a used Camry? Browse Toyota cars for sale now and compare prices.", href: "/used-cars/toyota", label: "Toyota cars" }],
    ],
  },
  "used-hybrid-car-uae": {
    title: "Buying a used hybrid car in the UAE: worth it or is petrol better? What to check",
    description: "Thinking of a used hybrid in the UAE? When a hybrid saves you money and when petrol makes more sense, how heat affects the battery, battery warranty, and what to check before you pay.",
    body: [
      ["p", "Hybrids are now a common sight on UAE roads: Camry Hybrid, Prius, RAV4, Lexus, and even a Land Cruiser hybrid. With more of them on the used market, buyers keep asking: is a used hybrid worth it, or is petrol simpler? And what about the battery in our heat? This guide gives practical answers and a checklist before you pay."],
      ["h2", "1. What is a hybrid?"],
      ["p", "A regular (non plug-in) hybrid has a petrol engine plus an electric motor and a battery. The battery charges itself from the engine and from braking: when you slow down, the system recovers part of the energy and stores it instead of losing it as heat. The electric motor then helps the engine, especially when pulling away and at low speeds."],
      ["p", "You never plug it in; you fill up with petrol like any car. Plug-in hybrids and full electric cars are a different calculation."],
      ["h2", "2. When does a hybrid save money, and when not?"],
      ["p", "A hybrid shows its advantage in traffic and city driving, with lots of stopping and starting. If most of your driving is long highway trips at steady speed, the fuel difference gets smaller."],
      ["ul", [
        "A hybrid suits you if you drive daily in city traffic, cover a lot of kilometres a year, or use the car for work or deliveries.",
        "Petrol may suit you better if you drive little, mostly on highways, or find a petrol version much cheaper. The price gap has to pay back through fuel savings.",
        "Do the maths yourself: compare both prices, your monthly kilometres and each car's official consumption. Don't rely on the seller's figures.",
      ]],
      ["h2", "3. Heat and the battery"],
      ["p", "High temperatures speed up battery ageing over the years; that is well known from battery research. It doesn't mean hybrids don't suit the UAE. Batteries have a cooling system, and many models have a battery air vent inside the cabin, often near the rear seat. If it is blocked by bags or dust, the battery runs hotter."],
      ["ul", [
        "Ask where the car was parked: covered parking is better than full sun all day.",
        "Find the battery air vent (the owner's manual shows where) and check it is clean and not blocked.",
        "Listen to the battery cooling fan: if it is unusually loud or runs all the time, have it checked.",
      ]],
      ["tip", "Heat affects the battery, but neglect affects it more. A regularly serviced hybrid kept under shade is often better than a lower-mileage one that was neglected."],
      ["h2", "4. Battery warranty: check it with the VIN"],
      ["p", "According to Toyota UAE's official warranty page, the hybrid battery is covered for 8 years or 160,000 km, whichever comes first, and the page says the warranty transfers to the next owner. The warranty depends on servicing to the factory schedule at the dealer's approved centres. Other brands have their own terms, so don't assume the same for every car."],
      ["ol", [
        "Get the VIN from the seller.",
        "Call the dealer and ask whether battery warranty remains and when it ends.",
        "Ask for the service history and any notes on the hybrid system.",
        "If the car is imported, the local dealer warranty usually doesn't cover it. Confirm before paying.",
      ]],
      ["cta", { text: "Check the VIN for free and confirm the model year and country of manufacture before calling the dealer.", href: "/vin-check", label: "VIN check" }],
      ["h2", "5. What to check on a used hybrid"],
      ["p", "Do the full normal used-car inspection, plus these hybrid points:"],
      ["ul", [
        "Start the car: the Ready light should come on with no hybrid system warning lights.",
        "Drive slowly: most hybrids move on electric power for a bit before the petrol engine starts. Note if the engine starts and stops oddly or far too often.",
        "Watch the battery gauge on the screen: if it swings up and down very quickly in normal driving, tell the inspector.",
        "Ask for a hybrid system check at the dealer or a centre with hybrid diagnostic equipment, not just a standard mechanical check.",
        "Ask if the battery was ever replaced, when and where, and ask for the invoice.",
        "Brakes on hybrids often wear more slowly thanks to energy recovery, but still check them.",
      ]],
      ["h2", "6. Accidents and flooding matter more on a hybrid"],
      ["p", "Hybrids have high-voltage cables and parts, usually orange. A heavy impact near the battery or water getting into the car can cause costly electrical problems. Check the accident report and ask the inspector to look at the battery area and cables. If you suspect the car was in rain or a flood, read the signs of a flooded car first."],
      ["cta", { text: "Read how to spot a car damaged by flooding and rain.", href: "/blog/flood-damaged-used-car-uae", label: "Flooded car signs" }],
      ["h2", "Summary"],
      ["ul", [
        "A used hybrid is a good choice if you drive a lot in the city.",
        "Heat affects the battery, so check where it was parked and that the air vent is clean.",
        "Confirm battery warranty and service history with the dealer using the VIN.",
        "Have the hybrid system checked with proper equipment.",
        "Compare the price with the petrol version and see if the difference really pays back.",
      ]],
      ["cta", { text: "Looking for a used hybrid? Browse Toyota cars for sale now and compare prices.", href: "/used-cars/toyota", label: "Toyota cars" }],
    ],
  },
  "used-car-websites-uae": {
    title: "Used car websites in the UAE: how to choose where to sell or buy",
    description: "Where to sell or buy a used car in the UAE? Listing sites, Instagram brokers and showrooms compared, and what to look for in any site before you post an ad or contact a seller.",
    body: [
      ["p", "The UAE used car market is big and there are plenty of options: listing websites, broker accounts on Instagram, showrooms and auctions. Each has its pros and cons. This guide explains the difference, and what to look for in any site before you post an ad or contact a seller."],

      ["h2", "1. Where used cars are bought and sold in the UAE"],
      ["ul", [
        "Listing websites and apps: you post your ad with photos and specs, and buyers contact you directly. Best if you want to reach the most buyers.",
        "Broker accounts on Instagram: they post your ad on their page, usually for a fee, and reach their followers. Fast, but the ad gets buried among posts after a few days.",
        "Showrooms: you sell the car to them or leave it on display. Quicker and easier, but the price is usually lower than a direct sale because the showroom needs its margin.",
        "Auctions: suit some cars, but the final price is out of your hands.",
      ]],

      ["h2", "2. What to look for in a listing website"],
      ["ul", [
        "Free listing, or a clear price from the start with no hidden fees.",
        "Direct contact between seller and buyer, by phone or WhatsApp, with no middleman pushing the price up.",
        "Clear search filters: make, model, year, mileage, emirate, specs (GCC or imported) and budget.",
        "Tools that help you decide, such as a price comparison with similar cars and a VIN check.",
        "A way to report suspicious ads, and clear warnings against scams.",
        "Works well in Arabic and fast on mobile, since most people browse on their phone.",
      ]],

      ["h2", "3. Tips for sellers"],
      ["ul", [
        "Photograph the car in daylight from every side, the interior, and the odometer.",
        "List the full specs: year, mileage, GCC or imported, any accidents or repaints. Being upfront saves you pointless calls.",
        "Price close to the market. Check what similar cars are listed for before you set yours.",
        "Have your papers ready: the mulkiya, the inspection and any dealer service record.",
      ]],

      ["h2", "4. Tips for buyers"],
      ["ul", [
        "Never transfer a deposit before you have seen and checked the car yourself.",
        "Check the VIN and match it with the mulkiya, and ask the dealer for the service record.",
        "Have the car inspected at an approved centre before you pay.",
        "Compare the price with similar cars of the same year and mileage.",
        "If the price is far below the market, ask why before you get excited.",
      ]],

      ["h2", "5. Why CarsUAE?"],
      ["p", "CarsUAE is an Arabic used car marketplace in the UAE: listing is free and buyers contact the seller directly by phone or WhatsApp. Every listing shows how its price compares with similar cars on the site, and you can check the VIN for free from the same page. We also show ads from approved brokers, credited to the account that posted them, so you know where every car comes from."],
      ["cta", { text: "Have a car to sell? List it free on CarsUAE and reach buyers directly.", href: "#sell", label: "Sell your car for free" }],
      ["cta", { text: "Looking for a car? Browse the used cars for sale now.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "used-car-insurance-uae": {
    title: "Used car insurance in the UAE: comprehensive or third party? A buyer's guide",
    description: "Bought a used car in the UAE? The difference between comprehensive and third-party insurance, what each covers, agency repair, and what happens to insurance on transfer.",
    body: [
      ["p", "The first question after agreeing on a used car is usually: how do I insure it, and do I need comprehensive or is third party enough? The choice makes a big difference to what you pay, and to what happens if you have an accident. This guide explains the difference simply, what to ask the insurer, and how insurance works with an ownership transfer."],

      ["h2", "1. Why insurance is required"],
      ["p", "In the UAE you cannot register a car or renew its registration without valid insurance. In Dubai, for example, the RTA checks the insurance and technical inspection before renewing a registration, and when a used car changes hands the buyer buys their own insurance through the app before the transfer is completed."],
      ["p", "So the seller's insurance does not pass to you. You take out a policy in your name, and the seller cancels theirs and claims back whatever share is due."],

      ["h2", "2. Third-party insurance: what it covers and what it doesn't"],
      ["p", "Third-party liability is the legal minimum and the cheapest option. Its policy wording is unified across insurers under Central Bank of the UAE rules, so the basic cover is the same whichever company you choose."],
      ["ul", [
        "Covers: damage your car causes to other people, their cars and their property, and injuries to them.",
        "Does not cover: any damage to your own car if you caused the accident.",
        "Does not cover: natural disasters such as floods, under the unified policy.",
        "Injuries to the driver and passengers are not fully covered unless you add a personal accident endorsement for an extra premium.",
      ]],
      ["tip", "Third party suits an older, low-value car that you would repair out of your own pocket anyway. For an expensive car, think carefully before settling for it."],

      ["h2", "3. Comprehensive insurance: when is it worth it?"],
      ["p", "Comprehensive includes everything in third party and also covers your own car, whether you were at fault or someone hit you. According to the Central Bank of the UAE's guide, the loss and damage cover includes:"],
      ["ul", [
        "Accidents, collisions and overturning.",
        "Fire, explosion and lightning.",
        "Theft, or deliberate damage by another person.",
        "Damage while the car is transported, loaded or unloaded.",
        "Any extra cover you agree with the insurer.",
      ]],
      ["p", "Comprehensive is worth it if the car is valuable, if you bought it with bank finance (ask the bank which cover it requires), or if you couldn't afford a big repair yourself."],
      ["tip", "Floods and rain damage are not guaranteed in every comprehensive policy. Ask the insurer directly whether the policy covers rain, flood and natural-disaster damage, and make sure the answer is written in the policy."],
      ["cta", { text: "Worried the car you want was flooded before? Read how to spot it before you insure it and pay.", href: "/blog/flood-damaged-used-car-uae", label: "Spot a flood-damaged car" }],

      ["h2", "4. Agency repair or a garage?"],
      ["p", "This matters a lot for used cars. According to the Central Bank's guide, agency repair with new original parts is generally for cars one year old or less with comprehensive cover, usually for an extra premium. After that the insurer can repair at suitable approved garages and may use non-original parts of the same quality."],
      ["p", "So if you buy a five-year-old car, don't expect agency repair unless the insurer offers it and writes it into the policy. Ask which garages the insurer works with in your emirate."],

      ["h2", "5. What to ask the insurer before you pay"],
      ["ol", [
        "What is the car's insured value? Make sure it is close to its market price, because a total-loss payout depends on it.",
        "What is the excess (the amount you pay per claim)?",
        "Is there a replacement car during repairs, and for how many days?",
        "Are you covered in Oman? If you drive there, ask about Oman cover.",
        "Is roadside assistance included (towing, battery, flat tyre)?",
        "Is personal accident cover for the driver and passengers included, or extra?",
      ]],
      ["p", "Note: under the unified policy, if repairs after an accident cost more than half the car's value, or the chassis has to be cut and welded, the car is treated as a total loss. That is why the insured value matters."],

      ["h2", "6. The no-claims discount: don't lose it"],
      ["p", "If you insured a car before without claims, your previous insurer must give you an insurance experience certificate free of charge (on paper or electronically). It helps you get a no-claims discount from the new insurer, and the discount grows with each claim-free year."],
      ["p", "So if you sell your old car and buy another used one, ask for the certificate before cancelling the old policy and give it to the new insurer."],

      ["h2", "7. Insurance and ownership transfer, step by step"],
      ["ol", [
        "Agree the price with the seller and check the car and its VIN.",
        "Take out your new policy in your name. In Dubai you can buy it through the RTA app during the transfer.",
        "Complete the transfer at a service centre or in the app.",
        "The seller asks their insurer to cancel the policy and refund the share due. The refund shrinks the longer the policy has run, and there is none if there is a claim the seller caused.",
      ]],
      ["p", "Want the documents and steps for each emirate? We have a full ownership transfer guide."],
      ["cta", { text: "Read the guide to transferring a used car's ownership in Dubai and the UAE.", href: "/blog/car-ownership-transfer-uae", label: "Ownership transfer guide" }],

      ["h2", "Summary"],
      ["p", "An old, low-value car? Third party is usually enough. An expensive or financed car? Take comprehensive and read the policy carefully, especially on floods, repairs and the insured value. And above all, choose the right car in the first place."],
      ["cta", { text: "Browse used cars for sale across the UAE and contact sellers directly.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "used-nissan-patrol-buying-guide": {
    title: "Used Nissan Patrol in the UAE: buying guide and what to check before you pay",
    description: "Buying a used Nissan Patrol in the UAE? The difference between the Y61, Y62 and Y63, and what to check in the gearbox, hydraulic suspension and engine before paying.",
    body: [
      ["p", "In the UAE the Patrol is more than a car: it is part of desert trips and weekends outdoors, which is why it is one of the most searched used cars. But it is heavy and powerful, and most have seen sand, heat and dune drives, so an inspection before buying matters. This guide covers the generations you will find on the market, what to check on each, and how to close the deal with peace of mind."],

      ["h2", "1. Which generation will you find?"],
      ["ul", [
        "Y61 (the older Patrol, including Safari and Super Safari): launched in the late 1990s. The best-known UAE versions use the 4.8-litre six-cylinder petrol engine (TB48). Desert fans like it for being simple and tough.",
        "Y62 (2010 on): revealed in Abu Dhabi in February 2010, and the most common modern used Patrol in the UAE. There are 4.0-litre V6 versions and 5.6-litre V8 versions with about 400 hp, with a 7-speed automatic.",
        "Y63 (the new generation): revealed in Abu Dhabi in September 2024, with a 3.8-litre V6 or a 3.5-litre twin-turbo V6, a 9-speed gearbox and more electronics. Used examples are still few and expensive.",
      ]],
      ["p", "The Y62 received styling updates over the years, the last big one in 2020 with a new grille and revised tail lights. Be careful: some older Patrols have been fitted with the newer look (a facelift conversion), so don't judge the year by the looks."],
      ["tip", "The real model year comes from the VIN and the registration card, not the grille and lights. A converted car should be priced for its original year."],
      ["cta", { text: "Check the VIN for free and confirm the make and year before the viewing.", href: "/vin-check", label: "Check a VIN" }],

      ["h2", "2. The gearbox: the most important thing to test"],
      ["p", "The Patrol's gearbox carries a heavy car and a big engine, and our heat is hard on the fluid. On the test drive:"],
      ["ul", [
        "Don't settle for a short drive with a cold car. Drive until the engine reaches normal temperature, because some faults only show when the gearbox is hot.",
        "Watch for hesitation, jerks or harsh shifts, especially at low speed and in traffic.",
        "Nissan treats the gearbox fluid as lifetime, but some owners noticed odd shifts when towing in hot weather, and some reviews suggest changing it periodically. Ask the seller when the fluid was last changed.",
        "Try four-wheel drive: Auto, 4H and 4L, and make sure the light changes and the car responds.",
      ]],

      ["h2", "3. Hydraulic suspension (HBMC)"],
      ["p", "Most top-spec Y62s have Hydraulic Body Motion Control, which reduces body roll in corners. It is not air suspension, but repairs can be costly compared with conventional suspension. What to do:"],
      ["ul", [
        "Look under the car for hydraulic fluid leaks at the shocks or lines.",
        "Park on level ground and check the car sits straight and doesn't lean to one side.",
        "On the drive, notice if it bounces a lot over bumps or leans too much in turns.",
      ]],

      ["h2", "4. Engine, cooling and air conditioning"],
      ["ul", [
        "Start the engine cold and listen: any persistent ticking or noise from the timing side needs a specialist's check.",
        "Look for oil leaks around the valve covers and under the engine, something UAE specialists often mention.",
        "Check the cooling system: coolant level, radiator and any signs of leaks. Heat and desert driving are hard on cooling.",
        "Test the air conditioning in every zone, front and rear, and make sure it stays cold at idle.",
        "Ask for the service history, especially on high-mileage cars.",
      ]],
      ["cta", { text: "Take the full step-by-step inspection checklist with you to the viewing.", href: "/blog/used-car-inspection-checklist", label: "Used car inspection checklist" }],

      ["h2", "5. Desert marks and modifications"],
      ["p", "The Patrol loves the desert, and the desert leaves marks. Get the car on a lift or look underneath at a garage:"],
      ["ul", [
        "Dents or scrapes under the chassis, and bent suspension arms.",
        "The engine oil sump, which is fairly exposed and can be hit by rocks.",
        "Brakes and tyres: the car is heavy and wears pads, discs and tyres faster, so factor them into the price.",
        "Modifications: lifts, turbos, exhausts or tuning. It is better to avoid heavily modified cars unless the work was done by an approved shop and you have the papers.",
      ]],

      ["h2", "6. Fuel and running costs"],
      ["p", "Be realistic: the 5.6-litre V8 is thirsty, real-world consumption is usually above the official figure, and the tank is large (140 litres). The V6 is easier on the wallet but less powerful. Think about how you'll use it: for mostly city driving the V6 may be enough; for desert trips and towing most people prefer the V8."],

      ["h2", "7. Before you agree on a price"],
      ["ol", [
        "Compare with Patrols of the same generation, year, mileage and engine (V6 or V8). The gap between versions is large.",
        "Ask about the specs: GCC or imported? Has the car been registered in accidents?",
        "Take the car to an approved inspection centre or a garage that knows the Patrol, and have the check cover the gearbox, suspension and underside.",
        "Use any fault the inspection finds, such as a leak, worn pads or old tyres, when negotiating the price.",
      ]],
      ["h2", "The bottom line"],
      ["p", "A used Patrol is an excellent choice if you buy it right: confirm the real year by VIN, test the gearbox hot, check the hydraulic suspension and leaks, and look underneath. Don't rush; there are plenty of Patrols on the market."],
      ["cta", { text: "Browse used Nissan cars on CarsUAE and contact the seller directly.", href: "/used-cars/nissan", label: "Browse used Nissan" }],
    ],
  },
  "used-car-scam-signs-uae": {
    title: "Used car scams in the UAE: signs of a fake ad and how to protect yourself",
    description: "Signs of a scam used-car ad in the UAE, the tricks fraudsters use on sellers such as forged cheques and fake transfer receipts, and where to report fraud.",
    body: [
      ["p", "Buying and selling cars online is easier than ever in the UAE: take photos, post the ad, and buyers call. Fraudsters exploit that same ease. Police in Dubai, Abu Dhabi and Sharjah have warned several times about tricks aimed at both sellers and buyers, and gangs have been caught buying expensive cars with forged cheques. This guide covers the signs of a scam ad, the tricks aimed at sellers, and what to do if it happens to you."],

      ["h2", "1. Signs of a scam ad when you're buying"],
      ["ul", [
        "The price is far below the market for no clear reason. Compare with cars of the same model, year and mileage, and if the gap is big, ask why.",
        "The seller asks for a deposit or transfer before you see the car, saying \"lots of buyers want it\" or \"I'll hold it for you\".",
        "The seller says he is travelling or abroad, and the car will be \"delivered\" after you transfer the money.",
        "He refuses a viewing or an inspection at an approved centre, or wants to meet somewhere odd and remote.",
        "The photos are taken from the internet or another ad, or are all close-ups that hide the plate and location.",
        "The name on the registration card differs from the person you're talking to, with no clear authorisation.",
      ]],
      ["p", "Watch the style more than the words. A fraudster is usually friendly and quick to reply, with a convincing story: travelling, needing money fast, or the car is with a relative. Whenever you ask a precise question or ask to see the car, he pushes you on time again. An honest seller doesn't mind you seeing and inspecting the car and taking your time, because he trusts his car."],
      ["tip", "Golden rule: don't transfer a single dirham before you have seen the car, test-driven it, and confirmed the registration is in the seller's name or that he has an official authorisation."],

      ["h2", "2. Check the car itself before paying"],
      ["ol", [
        "Ask for a copy of the registration card and compare its chassis number with the number on the car (usually at the windscreen and on the door pillar).",
        "Check the VIN and make sure the make, model and year match the ad.",
        "Take the car to an approved inspection centre or a garage you trust before you agree.",
        "Make the ownership transfer and the payment happen at the same time, in an official place such as a vehicle registration centre.",
      ]],
      ["cta", { text: "Before the viewing, check the VIN for free and see the car's details.", href: "/vin-check", label: "Check a VIN" }],

      ["h2", "3. When you're selling: the fake buyer's tricks"],
      ["p", "Fraud isn't only aimed at buyers. Many people have sold their cars and never received a dirham. The best-known tricks police have warned about:"],
      ["ul", [
        "Forged transfer receipt: the buyer inspects the car and sends a photo of a bank transfer receipt, saying the money will arrive in a few days. You hand over the car and the money never comes. Abu Dhabi Police warned about this in May 2024.",
        "Forged cheque at weekends and holidays: a fake cheque is deposited at an ATM on a holiday, your bank texts that the cheque is \"under collection\", and you think the money is on its way. Sharjah Police warned about this method.",
        "\"Company representative\": in 2025 Dubai Police caught a gang buying expensive cars from online ads; one member negotiated, another posed as a company representative and handed over a forged cheque, and the cars were shipped abroad within hours of the ownership transfer.",
        "Late-night rush: fraudsters like to close the deal at night or before a holiday, so you can't check with the bank.",
      ]],

      ["h2", "4. How to protect yourself when selling"],
      ["ul", [
        "Don't hand over the car or transfer ownership until the full amount has actually reached your account, not a receipt photo or an \"under collection\" text.",
        "If paid by cheque, call the bank and confirm the cheque is genuine and has cleared before handover. This is exactly what Dubai Police advise.",
        "Avoid closing a sale at weekends or on public holidays when banks are closed.",
        "Meet the buyer in a public place with cameras, such as an inspection or registration centre, not an empty spot.",
        "Don't share more copies of your personal documents or bank details than needed.",
      ]],
      ["cta", { text: "Learn the ownership transfer steps and required papers before you buy or sell.", href: "/blog/car-ownership-transfer-uae", label: "Ownership transfer guide" }],

      ["h2", "5. Suspicious messages and links"],
      ["p", "Sometimes the \"buyer\" sends a link that supposedly lets you receive the money or confirm shipping, and asks for your card details or the verification code from your bank. That's fraud. Receiving money never needs your card number or OTP. Don't open strange links and never share a code with anyone, whatever they say."],

      ["h2", "6. Been scammed? Where to report"],
      ["p", "The sooner you report, the better the chance police can stop the fraudster. Official channels:"],
      ["ul", [
        "The nearest police station, or call 999 in an emergency.",
        "The Ministry of Interior eCrimes platform, in the MOI UAE app.",
        "Dubai Police eCrime at ecrime.ae or the Dubai Police app.",
        "Abu Dhabi Police Aman service.",
        "The federal Public Prosecution's My Safe Society app.",
      ]],
      ["tip", "Keep everything: the fraudster's number, the chats, photos of the receipt or cheque, and the ad link. They help the police a lot."],

      ["h2", "Summary"],
      ["p", "Most used-car fraud relies on one thing: making you rush. See the car yourself, check the registration and VIN, and don't hand over or accept anything until the money is really in the account. If something doesn't feel right, walk away; there are plenty of other cars."],
      ["cta", { text: "Browse used cars on CarsUAE, contact the seller directly, and see the car before paying anything.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "flood-damaged-used-car-uae": {
    title: "Flood-damaged car? How to spot a used car hit by floods and rain in the UAE",
    description: "A practical guide to spotting a used car that took on rainwater in the UAE: the smell, rust, electrics, seat belts, and the questions to ask before you buy.",
    body: [
      ["p", "On 16 April 2024 the UAE saw its heaviest rain in around 75 years, and many cars sat in water that reached the doors and sometimes the dashboard. Some were properly repaired and came back to the market; others were only cleaned on the outside and listed as if nothing had happened. Every rainy season the same question returns: how do I know the car I'm buying wasn't flooded? This guide gives you simple steps you can do yourself before you pay."],

      ["h2", "1. Why is a flooded car a big problem?"],
      ["p", "Water doesn't just stain the upholstery. It reaches the wiring, connectors and control units under the seats and dashboard, and corrosion starts quietly. The car may drive normally for the first weeks, then electrical faults come and go, warning lights appear, or a smell never leaves. These faults are expensive and hard to fix because their source isn't obvious."],
      ["p", "Second: if the car only had third-party insurance, the policy doesn't cover flood damage to the car itself, so the owner pays for repairs. That's why some people prefer to sell quickly rather than repair properly."],

      ["h2", "2. Use your nose first"],
      ["ul", [
        "Open a car that has been closed in the sun and smell it before the AC is switched on. A damp or musty smell is a clear sign.",
        "Be wary of a car that smells too fresh, or has several air fresheners. Sometimes the scent is covering something.",
        "Turn on the AC and smell the air from the vents. A bad smell can come from moisture in the system.",
      ]],

      ["h2", "3. Interior: look for water marks"],
      ["ul", [
        "Pull the seat belt all the way out and look at the part that normally stays rolled up. Water stains, damp or mud there are a strong sign.",
        "Feel the carpet under the feet and lift a corner if you can. Damp or fine silt underneath isn't normal.",
        "Open the boot, lift the floor and check the spare-wheel well: rust, water or a mud line.",
        "Check the seat rails and mounting bolts. Rust there on a fairly new car doesn't make sense.",
        "Notice if the carpet or upholstery is new or a different shade from the rest of the cabin for no clear reason.",
      ]],
      ["tip", "Rust in places water doesn't normally reach, like under the dashboard, inside the door hinges or on the steering column, matters more than anything the seller says."],

      ["h2", "4. Electrics: try every button"],
      ["p", "Electrics are the first thing to be damaged and the last to show it. Don't rush this step:"],
      ["ol", [
        "Turn the ignition on and watch the dashboard warning lights: they should all light up for a moment and then go out, especially airbag and ABS. A light that never comes on may have been disconnected to hide a problem.",
        "Test every window, mirror, central locking, radio and speakers, the screen, camera and sensors.",
        "Check the front and rear lights: condensation or a water line inside the lens is a warning.",
        "Run the AC at full, plus the wipers and horn.",
        "Anything that works one moment and stops the next is one of the worst signs.",
      ]],

      ["h2", "5. Underneath and on the test drive"],
      ["ul", [
        "Ask for the car to be put on a lift at a garage or inspection centre, and look for rust underneath, on the suspension and around the wheels.",
        "A line of dust or mud at the same level in the engine bay or on the doors shows how high the water reached.",
        "On the test drive, watch for engine misfires, odd gear changes, or a warning light coming on while driving.",
      ]],
      ["cta", { text: "Want a full step-by-step used car inspection checklist?", href: "/blog/used-car-inspection-checklist", label: "Inspection checklist" }],

      ["h2", "6. Questions to ask the seller"],
      ["ul", [
        "Where was the car during the rain? In a house, a basement, or on the street?",
        "Did water get in, or was it towed away on a rainy day?",
        "Is there an insurance claim on it? Was it repaired at the dealer?",
        "Do you have the service history or the invoices for the last repair?",
      ]],
      ["p", "An honest seller answers clearly and shows the paperwork. Dodging questions or rushing the sale («another buyer wants it today») is reason enough to slow down."],
      ["cta", { text: "Before the viewing, check the VIN and make sure the car's details match the ad.", href: "/vin-check", label: "VIN check" }],

      ["h2", "7. Too cheap? Don't celebrate yet"],
      ["p", "If you find a car of the same model, year and mileage priced far below the other ads, ask yourself why. Sometimes the seller really is in a hurry; sometimes the price hides a story like a flood or a major accident. Compare the price with similar cars on the market, and if the gap is big for no clear reason, make the inspection more thorough and ask more questions."],

      ["h2", "8. The final step: an approved inspection"],
      ["p", "Even if everything looks fine, take the car to an approved inspection centre or a garage you trust before you pay. Inspection centres in the UAE offer full pre-purchase checks covering the electrics, chassis and underbody, and the cost is small next to losing money on a flooded car. Ask the centre to note any signs of water or unusual rust in the report."],
      ["tip", "Never transfer any money before you have seen and checked the car yourself. If it doesn't feel right, walk away: the market is full of options."],

      ["h2", "Summary"],
      ["p", "A flooded car can be spotted if you take your time: smell the cabin, pull the seat belt, lift the carpet, test every button and look underneath. Ask the seller clear questions, and let an approved inspection have the last word before you pay."],
      ["cta", { text: "Browse the used cars for sale on CarsUAE now and contact sellers directly.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "used-land-cruiser-buying-guide": {
    title: "Used Land Cruiser in the UAE: which generation to pick and what to check",
    description: "A guide to buying a used Toyota Land Cruiser in the UAE: the 200 vs the 300 series, the latest recall campaigns, and what to check in the engine, gearbox and underbody.",
    body: [
      ["p", "In the UAE the Land Cruiser is more than a car: it's the pick for families, desert trips and hunting season. Because demand is high, used prices stay high too, so a mistake is expensive. This guide explains the generations you'll find on the market, the latest recall campaigns, and how to check the car step by step before you pay a single dirham."],

      ["h2", "1. Which generation will you find?"],
      ["p", "Most used Land Cruisers for sale today come from two generations:"],
      ["ul", [
        "200 series: launched in late 2007 and built until 2021, with several updates to the looks and equipment over the years. In the GCC it came with V6 and V8 engines depending on the grade, with a conventional automatic gearbox. It's known for toughness and parts are easy to find, but most examples now have high mileage.",
        "300 series: launched in the UAE in June 2021. GCC grades came with two choices: a 4.0-litre V6 or a 3.5-litre twin-turbo V6, both with a 10-speed automatic. Known grades: EXR, GXR and VXR, later joined by GR Sport.",
        "In 2025 a hybrid version of the 300 series arrived in the UAE, pairing the 3.5 twin-turbo with a hybrid system. It's still new and rare on the used market.",
      ]],
      ["tip", "Don't rely on the seller's word about the grade and engine. Check the registration card and the VIN, and compare the grade with the equipment actually in the car."],

      ["h2", "2. Recall campaigns on the 300 series: you need to know"],
      ["p", "In October 2026 Al-Futtaim Motors, in coordination with the Ministry of Economy and Tourism, announced three recall campaigns covering about 29,774 Land Cruiser 300s in the UAE built between 2021 and 2024:"],
      ["ul", [
        "3.5 twin-turbo engine: possible manufacturing debris that can damage the crankshaft bearings in cars built in 2023 and 2024. Symptoms: knocking, rough running, hard starting, and sometimes the engine stalling while driving. The fix is a free inspection and an engine replacement where needed.",
        "Engine control software: a free update because engine output may not match the approved specification in some conditions.",
        "10-speed gearbox: the largest campaign, a free inspection and reprogramming of the transmission control unit because of possible gearbox damage or fluid leaks.",
      ]],
      ["p", "So if you want a used Land Cruiser 300, ask the seller whether the car has been to the dealer and had the recalls done, and ask for something in writing or a service record that proves it. The campaigns are free, but it's better to confirm they were done before you buy, not after."],
      ["cta", { text: "Have the VIN? Check it here and see the car's data and recalls where available.", href: "/vin-check", label: "Check the VIN" }],

      ["h2", "3. Check the engine and gearbox"],
      ["ul", [
        "Start the car cold and listen for any knocking or odd noise in the first minutes.",
        "Look at the engine oil: colour and level. Thick black oil or a very low level points to poor maintenance.",
        "On the 200 series in particular, ask about oil consumption and check the level yourself, as some cars use more oil than normal.",
        "Try every gear: shifts should be smooth, with no jolt or delay.",
        "Look under the car for engine or gearbox oil leaks.",
        "Ask for the service history, ideally from the dealer.",
      ]],
      ["p", "On the test drive, don't settle for a lap around the block. Take it on a fast road, try acceleration and braking, and watch for any steering shake or suspension noise over bumps. Run the AC at full blast too, because weak AC in our summer is no small thing."],

      ["h2", "4. Desert and sand: check underneath"],
      ["p", "Many Land Cruisers in the UAE spend time on dunes and in the desert, and that use shows under the car, not on top:"],
      ["ul", [
        "Check the chassis, sills and rear floor for knocks, bends or rust.",
        "Inspect the front drive-shaft boots: if they're cracked or leaking grease, costs are coming.",
        "With the steering at full lock, listen for clicking from the front.",
        "Check the air filter: lots of sand in it means the car has done plenty of desert driving.",
        "Make sure the tyre pressures are right; some owners deflate for sand and forget to reinflate.",
        "Make sure the spare wheel under the car lowers normally and is in good shape.",
      ]],
      ["tip", "If the mileage is low but the underside is battered and full of sand, stop and ask more questions. Mileage alone doesn't tell the whole story."],

      ["h2", "5. Paperwork and specs"],
      ["ul", [
        "Make sure the car is GCC spec if that's what you want. Imported Land Cruisers are on the market, and the spec difference affects price, cooling and parts.",
        "Check accident history, fines and any mortgage before you pay.",
        "Compare the mileage with the car's age and service record. If anything doesn't add up, ask.",
        "Take the car to an approved inspection centre before you complete the deal.",
      ]],
      ["cta", { text: "Want to understand GCC vs imported specs and how to confirm? Read our guide.", href: "/blog/gcc-vs-american-specs", label: "GCC or imported?" }],

      ["h2", "6. Bottom line: which one suits you?"],
      ["p", "If your budget is limited and you want a proven car with easy parts, a clean 200 series with a clear service record is a sensible choice; look for reasonable mileage and a healthy underside. If you want the newest and can afford it, the 300 series is stronger and more modern, but make sure the recalls are done. Either way, a pre-purchase inspection is what protects you."],
      ["cta", { text: "Browse the Land Cruisers and other Toyotas on CarsUAE now and contact the seller directly.", href: "/used-cars/toyota", label: "Used Toyota cars" }],
    ],
  },
  "car-ownership-transfer-uae": {
    title: "Used car ownership transfer in Dubai and the UAE: steps and documents",
    description: "How to transfer ownership of a used car in Dubai and the other emirates: documents, fines and mortgage, insurance and inspection, the online sale agreement, and mistakes to avoid.",
    body: [
      ["p", "Agreed on the car and paid a deposit? Good, but the deal isn't done until the car is officially in the buyer's name. Transferring ownership in the UAE is easier than it used to be and mostly happens on your phone, but there are steps and documents, and missing one stalls the whole thing. This guide walks through the Dubai process step by step as the Roads and Transport Authority (RTA) describes it, and what to do if the car is registered in another emirate."],

      ["h2", "1. First: clear the car's file"],
      ["p", "Most stalled transfers come down to one thing: the car's file isn't clean. The seller should sort these out before starting:"],
      ["ul", [
        "Pay every traffic fine on the car, in Dubai and in the other emirates too.",
        "If the car is mortgaged to a bank, settle the loan and release the mortgage. In Dubai the release is electronic once the bank sends it.",
        "If the registration has expired, pay the non-renewal fine.",
      ]],
      ["tip", "Buyers: don't pay in full before confirming the car has no mortgage and no fines. If the seller is paying off the loan with your money, pay the bank directly with clear paperwork."],

      ["h2", "2. Documents you need"],
      ["p", "The list is short, but every item matters:"],
      ["ul", [
        "A valid Emirates ID for the seller and the buyer.",
        "New electronic insurance in the buyer's name.",
        "A passed electronic technical inspection. New cars under three years old usually don't need one, but confirm at the time.",
        "If the customs card shows the car isn't GCC spec (imported), proof of compliance with GCC specifications is required.",
        "If someone acts for the seller or buyer: a power of attorney covering the sale and disposal of vehicles. A power of attorney issued outside the UAE must be attested by the Ministry of Foreign Affairs.",
        "A buyer without a traffic file: Emirates ID for citizens, or passport, residence visa and an Emirates ID copy for residents.",
      ]],
      ["cta", { text: "Before finishing the paperwork, make sure the VIN matches the car and see what it tells you.", href: "/vin-check", label: "Check the VIN" }],

      ["h2", "3. The steps in Dubai, from your phone"],
      ["p", "Dubai's RTA now uses an electronic sale and purchase agreement, and traditional paper agreements are no longer accepted at service centres. The seller starts the transaction:"],
      ["ol", [
        "The seller logs in to the RTA app, the RTA website or the Dubai Now app with UAE Pass and chooses the change vehicle ownership service.",
        "They select the car and pay any fines.",
        "They enter the buyer's Emirates ID number and mobile number.",
        "They choose what to do with the plate: hand it over or reserve it.",
        "The buyer receives a link by message, signs the agreement and pays the fees.",
        "The seller then signs and hands over the plate.",
        "The buyer completes insurance, inspection and registration at a service centre.",
      ]],
      ["p", "If you'd rather not use the app, you can do it at a Customer Happiness Centre or a vehicle registration and inspection centre: staff send you a link to upload the documents and sign electronically."],

      ["h2", "4. Important things to know"],
      ["ul", [
        "The online sale agreement is valid for 14 days only. If you don't finish within that time it is cancelled and you start again, and the RTA advises completing the whole transaction within 14 days to avoid fines.",
        "If anything in the agreement changes after both of you sign, it becomes void.",
        "Ownership moves to the buyer only after the seller hands over the plate.",
        "If the seller isn't available, the buyer can complete it with a sale agreement from an accredited Dubai showroom.",
        "The online agreement is for Dubai. A car registered in another emirate follows that emirate's system.",
      ]],

      ["h2", "5. Car registered in Abu Dhabi, Sharjah or another emirate?"],
      ["p", "Each emirate has its own licensing authority, and the idea is roughly the same: a clean file, insurance in the buyer's name, inspection where required, and both parties present or signing electronically."],
      ["ul", [
        "Abu Dhabi: the service is on the TAMM platform.",
        "Other emirates: through the Ministry of Interior app and website, or the emirate's licensing centres.",
        "Conditions and fees change from time to time, so check them on the authority's own site before you go rather than relying on figures from other websites.",
      ]],

      ["h2", "6. Mistakes that ruin the deal"],
      ["ul", [
        "Handing over the car or the key before the full amount arrives. Make payment happen at the transfer, and a bank transfer is safer than a lot of cash.",
        "Buying without an inspection. Have the car checked at an approved centre before you sign anything.",
        "Agreeing on a private paper without an official transfer. Until ownership moves, the car is legally the seller's, and any fine or accident comes back to them.",
        "Not checking the seller. Match the name on their Emirates ID with the name on the registration, and ask for the power of attorney if someone else is selling for them.",
      ]],

      ["h2", "7. Sellers: what to do after the sale"],
      ["p", "Deal done? A few small things protect you from headaches later:"],
      ["ul", [
        "Confirm in the app that the car is no longer registered in your name. Until then, any fine on it comes back to you.",
        "If you reserved the plate, check that it is now reserved in your name.",
        "Dubai's change of ownership service gives you an insurance refund certificate for the sold car. Call your insurer and ask about a refund of the remaining period or moving it to your new car.",
        "If you advertised the car on CarsUAE, press «Mark as sold» so the ad disappears and the calls stop.",
      ]],
      ["tip", "Keep photos of the agreement and the payment receipt, and put the whole deal in writing on WhatsApp: the price, the deposit and who pays the fees. That avoids disputes later."],
      ["cta", { text: "Looking for a used car? See the latest ads across the UAE and contact sellers directly.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
  "sell-used-car-uae-guide": {
    title: "How to sell your used car fast and at a good price in the UAE",
    description: "A practical guide to selling your used car in the UAE: setting the right price, preparing the car, taking photos and writing the ad, and handling the bank loan and ownership transfer without headaches.",
    body: [
      ["p", "Want to sell your car without it sitting in the listings for months, and without selling it for less than it's worth? The secret isn't luck. It's four things: a sensible price, a clean car, clear photos and an honest ad. This guide walks you through it step by step, from day one to the day of the ownership transfer."],

      ["h2", "1. Get the price right first"],
      ["p", "The biggest reason a car doesn't sell is the price. Set it too high and people skip your ad. Set it far too low and you lose money, and buyers suspect something is wrong with the car."],
      ["ul", [
        "Look for cars like yours: same make, model and year, similar mileage, and the same specs (GCC or imported).",
        "Note the prices of five or six ads and take the middle, not the cheapest or the most expensive.",
        "Go a little higher if your car has low mileage, dealer warranty or a full service history. Go lower if it has repainted panels, an accident history or needs tyres.",
        "Leave a little room to negotiate. Most buyers in the UAE want to bargain, so don't start with your final price.",
      ]],
      ["cta", { text: "See prices of cars similar to yours before you set your price.", href: "/used-cars", label: "Compare prices" }],

      ["h2", "2. Get the papers ready now"],
      ["p", "A serious buyer asks about the papers before asking about the colour. Prepare them from the start so the sale doesn't stall at the last minute."],
      ["ul", [
        "The original registration card (mulkiya) and your Emirates ID.",
        "Service history: dealer or garage invoices. This is one of the strongest things for a buyer's trust.",
        "Pay any traffic fines, because ownership can't be transferred while fines are outstanding.",
        "If the car is more than three years old, it will usually need to pass a technical inspection before the transfer, unless it has a valid one. Check the current rules on the website of the RTA or the traffic authority in your emirate.",
      ]],

      ["h2", "3. Still paying a bank loan? Here's what to do"],
      ["p", "Many people sell cars that are still mortgaged to the bank. That's normal, but it takes a few steps. You can't transfer ownership while the mortgage is on the car."],
      ["ol", [
        "Call the bank and ask for the exact outstanding amount to settle the loan.",
        "Settle the loan yourself, or agree with the buyer that they pay the outstanding amount to the bank out of the car's price.",
        "Once it's settled, get a clearance letter from the bank to release the mortgage.",
        "Then go to a service centre to transfer the ownership.",
      ]],
      ["tip", "If the buyer is paying off the loan for you, make sure the payment goes directly to the bank with clear paperwork, and don't hand over the car until the payment is confirmed. Some banks also let the buyer take over the loan, so ask yours."],

      ["h2", "4. Clean the car and fix the small things"],
      ["p", "A clean car sells faster and for a better price, even in the same mechanical condition. First impressions count."],
      ["ul", [
        "A full wash inside and out; clean the carpets, the dashboard and the air vents.",
        "Remove all your personal things from the cabin and the boot.",
        "Fix the cheap things: a blown bulb, old wiper blades, a top-up of washer fluid.",
        "Make sure the air conditioning cools well. In the UAE it's the first thing a buyer tries.",
        "Don't hide any fault. If there's a problem, mention it openly or fix it. The buyer will inspect the car, and a hidden fault ruins trust and the whole sale.",
      ]],
      ["cta", { text: "Find out what a buyer will check so you can prepare your car first.", href: "/blog/used-car-inspection-checklist", label: "Inspection checklist" }],

      ["h2", "5. Photograph the car properly"],
      ["p", "Photos are what make a buyer stop while scrolling through ads. Dark or distant photos let your ad get lost among the others."],
      ["ul", [
        "Shoot in daylight, in the morning or before sunset, in an open spot with a tidy background. Avoid harsh midday sun, which causes reflections.",
        "Shoot from every side: front, back, both sides and the four corners.",
        "Shoot the inside: front and back seats, the dashboard with the mileage showing and the engine running, and the screen.",
        "A photo of the engine, the tyres and the boot.",
        "If there's a scratch or a repainted panel, photograph it. Honesty here saves you pointless calls.",
        "Wipe the lens before you shoot, and hold the phone sideways.",
      ]],

      ["h2", "6. Write a clear and honest ad"],
      ["p", "A good ad answers the buyer's questions before they call. You get fewer calls, but more serious ones."],
      ["ul", [
        "Give the basics: make, model, year, mileage, specs (GCC or imported), emirate and price.",
        "Describe the condition honestly: repainted panels, accidents, the last service, the tyres, and any warranty.",
        "Say why you're selling in one sentence, for example: I want a bigger car, or I'm leaving the country.",
        "Say whether the price is negotiable.",
        "Give a mobile number you will answer, ideally one with WhatsApp.",
      ]],
      ["tip", "Buyers can check the VIN themselves. Don't list specs that aren't true; it will come out and you'll lose the buyer."],

      ["h2", "7. Stay careful at the meeting and the sale"],
      ["ul", [
        "Meet the buyer in a public place in daylight, and bring someone with you if you can.",
        "On the test drive, stay in the car with the buyer, and check their licence first.",
        "Don't hand over the car or the registration until the full amount has arrived. A bank transfer at the time of the ownership transfer is safer than a lot of cash.",
        "Ignore messages that ask you to pay shipping fees or open strange links to receive the money.",
        "After the transfer, cancel or move your insurance on the car, and ask your insurer about any refund.",
      ]],

      ["cta", { text: "Is your car ready? Post your ad on CarsUAE for free and let buyers contact you directly.", href: "#sell", label: "Sell your car" }],
    ],
  },

  "used-car-inspection-checklist": {
    title: "Inspecting a used car before you buy: a complete step-by-step checklist",
    description: "Before you buy a used car in the UAE: what to check on the body, engine, gearbox and air conditioning, how to read a tyre's date, and why an inspection at an approved centre can save you thousands of dirhams.",
    body: [
      ["p", "Buying a used car can be the best deal you ever make, or the biggest mistake. The difference is often half an hour of checking before you pay. Here is a practical checklist to follow step by step, whether you're buying from a private seller or a showroom."],

      ["h2", "Before you go to see the car"],
      ["ul", [
        "Ask the seller for the VIN (chassis number) and a photo of the registration card, and ask: is there a bank loan or any fines on the car?",
        "Compare the price with similar cars (roughly the same model, year and mileage). A price far below the market deserves a question.",
        "Check the VIN to find the country of manufacture, model year and factory specs, and make sure they match the ad.",
        "Ask for the service history: dealer or garage invoices, or ask the dealer using the VIN.",
      ]],
      ["cta", { text: "Have the VIN? Check it for free before you go.", href: "/vin-check", label: "VIN check" }],

      ["h2", "Body and frame"],
      ["ul", [
        "Look at the car in daylight, not at night or under a shade. A slight colour difference between panels usually means repainting.",
        "Check the gaps between the doors, bonnet and bumper. If the gap isn't even on both sides, the panel may have been removed or the car may have been in an accident.",
        "Look for paint marks on the rubber seals or the glass, a sign of repainting after an accident.",
        "Look under the car: heavy rust, welding marks, or oil or water leaks.",
        "Glass: all the original windows usually carry the same marking. A different one may mean it was replaced after an accident.",
      ]],

      ["h2", "Tyres"],
      ["ul", [
        "The side of the tyre has a 4-digit code showing when it was made: the first two digits are the week, the last two the year. For example, 3522 means week 35 of 2022.",
        "Old tyres fail the technical inspection even if they look fine, which means you'll pay for them after buying.",
        "Uneven wear (more on the inside or outside) points to an alignment or suspension problem.",
      ]],

      ["h2", "Inside the car"],
      ["ul", [
        "Turn the air conditioning to its coldest setting. In the UAE this is the most important check: it must cool quickly and strongly, and a compressor repair is expensive.",
        "Compare the mileage with the wear on the steering wheel, pedals and seats. Low mileage with a worn steering wheel suggests the odometer may have been changed.",
        "When you start the car, the dashboard warning lights should come on and then go off. If the engine, airbag or brake light stays on, there's a problem.",
        "Try everything: windows, mirrors, screen, camera, sensors and electric seats.",
        "A damp smell or water marks under the carpets can be a sign the car has been flooded.",
      ]],

      ["h2", "Engine"],
      ["ul", [
        "Ask for the engine to be cold when you arrive. Some problems disappear once the engine is warm.",
        "Blue smoke means the engine is burning oil. Thick, constant white smoke can mean coolant is getting into the engine.",
        "Open the oil cap: a milky white substance there is a serious warning sign.",
        "Listen to the engine: ticking or a strange metallic noise needs checking.",
      ]],

      ["h2", "Test drive"],
      ["ul", [
        "The gearbox should shift smoothly without jolts or delay, at both low and high speeds.",
        "At a moderate speed, loosen your grip on the wheel: the car should go straight and not pull to one side.",
        "Brake hard in a safe place: the car shouldn't pull to one side and the steering wheel shouldn't shake.",
        "Listen for any knocking from the suspension when you go over a speed bump.",
      ]],

      ["h2", "Inspection at an approved centre"],
      ["p", "Even if everything looks fine, take the car for a pre-purchase inspection at an approved inspection centre or a garage you trust. A full inspection finds things you can't see: repainting and accidents, the condition of the gearbox and engine, and the suspension. It usually costs between AED 250 and AED 1,000 depending on the place and the type of inspection, which is little compared with a gearbox or engine repair."],
      ["tip", "If the seller refuses to let you inspect the car at a centre, take that as a clear sign. A seller whose car is sound isn't afraid of an inspection."],

      ["h2", "Papers and ownership transfer"],
      ["ul", [
        "Make sure the name on the registration is the person selling to you, or that they hold an official power of attorney.",
        "Make sure there's no bank mortgage on the car. If there's a loan, it must be paid off and the mortgage released before the transfer.",
        "The transfer requires the car to pass a technical inspection, and the inspection certificate is only valid for a limited time.",
        "Don't pay a deposit before seeing the car yourself. Ideally pay the full amount by bank transfer at the time of the ownership transfer.",
      ]],

      ["cta", { text: "Ready to look? Browse used cars for sale across the UAE.", href: "/used-cars", label: "Browse cars" }],
    ],
  },

  "gcc-vs-american-specs": {
    title: "GCC or imported? The difference between GCC and American specs, and how to check",
    description: "The difference between a GCC-spec car and an American import, why GCC cars cost more, and how to check a car's specs before you buy in the UAE: the dealer, the door sticker, the speedometer and the accident report.",
    body: [
      ["p", "«GCC or imported?» is the first question every buyer in the UAE asks, and for good reason: the price difference can be thousands of dirhams, and the difference in condition can be even bigger. This guide explains the difference and how to check for yourself before you pay."],

      ["h2", "What does GCC spec mean?"],
      ["p", "A GCC-spec car is one the manufacturer built for the Gulf markets and that was first sold through a dealer in the region. Manufacturers prepare these cars for the Gulf climate. The details vary from brand to brand, but they usually include:"],
      ["ul", [
        "Stronger cooling for the engine and gearbox, because temperatures here go above 45°C.",
        "A more powerful air conditioning system.",
        "Air filters that cope better with dust and sand.",
        "Better protection against rust and humidity.",
      ]],
      ["p", "Most importantly, a GCC car has a record with the dealer in the region, and its warranty and servicing are with the local dealer."],

      ["h2", "What does imported mean?"],
      ["p", "An imported car was made for another market (usually the US or Canada, sometimes Japan or Europe) and then shipped to the UAE. Many come from car auctions in the US, and some have been in an accident, flooded, or registered as «salvage», meaning the insurer there declared it a total loss before it was repaired and shipped."],
      ["p", "Not every imported car is bad. Some are clean and very well priced. The problem is that you don't know its history unless you look it up."],

      ["h2", "Why do GCC cars cost more?"],
      ["ul", [
        "The history is known: the dealer has the service record, and there are usually only one or two owners in the same country.",
        "They are built for the Gulf climate at the factory.",
        "They are easier to sell, and for a better price, when you sell later.",
        "Some insurers or dealers treat imported cars on different terms, so ask before you buy.",
      ]],

      ["h2", "How to check that a car is GCC spec"],
      ["ol", [
        "Ask the dealer: call the brand's dealer and give them the VIN. If the car was sold through them, they'll tell you and give you the service history. This is the strongest proof.",
        "The driver's door sticker: open the driver's door and look at the label on the frame. A car made for the US market usually has an English label saying it meets the U.S. Federal Motor Vehicle Safety Standards.",
        "The speedometer: an American car shows miles per hour (MPH) in large numbers, with kilometres small or missing. The speedometer is sometimes swapped, so don't rely on it alone.",
        "The owner's manual and the screen language: a GCC car usually comes with an Arabic manual and a screen system that supports Arabic.",
        "A vehicle history report: if you suspect it's an American car, get a report such as Carfax or AutoCheck using the VIN. It shows whether it was sold at auction, had an accident, or is registered as salvage.",
      ]],
      ["tip", "The VIN alone doesn't prove a car is GCC spec. Its first character shows the country of manufacture, not the market it was sold in. For example, many GCC Chevrolets and GMCs are made in the US, and their VIN starts with 1 just like American ones. Any claim that «a VIN starting with letter X means GCC» is wrong."],
      ["cta", { text: "Check a VIN for free: country of manufacture, model year and factory specs.", href: "/vin-check", label: "VIN check" }],

      ["h2", "The bottom line"],
      ["ul", [
        "GCC cars cost more because they are built for our climate and their history is known.",
        "An imported car can be a good deal, as long as you know its history from a report and an inspection.",
        "The strongest way to check: ask the dealer with the VIN, then have the car inspected at an approved centre.",
        "Don't rely on the seller's word alone. Ask for proof.",
      ]],
      ["cta", { text: "Looking for a GCC car? Use the specs filter on the cars page.", href: "/used-cars", label: "Browse cars" }],
    ],
  },
};
