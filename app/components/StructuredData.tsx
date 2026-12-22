import { FAQ } from "./faq";
import { OFFER } from "./new-year/offer";

const SITE = "https://www.822athletics.com/";
const BUSINESS = `${SITE}#business`;

const MEMBERSHIPS = [
	["3 classes per week membership", "125.00"],
	["4 classes per week membership", "140.00"],
	["Unlimited classes membership", "155.00"],
];

const COACHES = [
	["Jenae Judge", "Owner / Head Coach", "jenae.jpg"],
	["Amy Powers", "Coach", "amy.jpg"],
	["Andrew Eyman", "Coach", "andrew.jpg"],
];

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "ExerciseGym",
			"@id": BUSINESS,
			name: "822 Athletics",
			alternateName: "822 Athletics Edmond",
			url: SITE,
			logo: {
				"@type": "ImageObject",
				url: `${SITE}rise-logo.png`,
				width: 1152,
				height: 833,
			},
			image: `${SITE}new-year-share.jpg`,
			description:
				"Family-friendly, beginner-friendly group fitness gym in Edmond, OK offering coach-led classes, strength classes, open gym and nutrition guidance for all fitness levels.",
			telephone: "+1-405-361-3471",
			priceRange: "$$",
			address: {
				"@type": "PostalAddress",
				streetAddress: "14310 N. Lincoln Blvd., Ste. 300",
				addressLocality: "Edmond",
				addressRegion: "OK",
				postalCode: "73013",
				addressCountry: "US",
			},
			// TODO(owner): add geo, hasMap and openingHoursSpecification (with holiday hours) once they
			// match the Google Business Profile. The site only lists class start times, not business hours.
			areaServed: [
				{ "@type": "City", name: "Edmond" },
				{ "@type": "City", name: "Oklahoma City" },
			],
			sameAs: [
				"https://www.facebook.com/822athletics",
				"https://www.instagram.com/822athletics",
				"https://www.tiktok.com/@822athletics",
			],
			employee: COACHES.map(([name, jobTitle, photo]) => ({
				"@type": "Person",
				name,
				jobTitle,
				image: `${SITE}${photo}`,
				worksFor: { "@id": BUSINESS },
			})),
			makesOffer: [
				{
					"@type": "Offer",
					"@id": `${SITE}#january-kickstart`,
					name: `${OFFER.name}: ${OFFER.summary}`,
					description:
						"New Year gym offer in Edmond, OK: 6 weeks of unlimited coach-led classes with nutrition guidance, accountability and support. Beginners and all fitness levels welcome. Starts January 4, 2027.",
					price: OFFER.price.toFixed(2),
					priceCurrency: "USD",
					availability: "https://schema.org/InStock",
					availabilityStarts: OFFER.startsAt,
					// TODO(owner): priceValidUntil = the sign-up cutoff date (YYYY-MM-DD).
					url: `${SITE}#new-year`,
					seller: { "@id": BUSINESS },
					itemOffered: {
						"@type": "Service",
						name: "6-Week January Kickstart Program",
						serviceType: "Group fitness program",
						provider: { "@id": BUSINESS },
						areaServed: { "@type": "City", name: "Edmond" },
					},
				},
				...MEMBERSHIPS.map(([name, price]) => ({
					"@type": "Offer",
					name,
					price,
					priceCurrency: "USD",
					priceSpecification: {
						"@type": "UnitPriceSpecification",
						price,
						priceCurrency: "USD",
						billingDuration: "P1M",
					},
					itemOffered: {
						"@type": "Service",
						name,
						serviceType: "Group fitness membership",
						provider: { "@id": BUSINESS },
					},
				})),
			],
		},
		{
			"@type": "WebSite",
			"@id": `${SITE}#website`,
			url: SITE,
			name: "822 Athletics",
			inLanguage: "en-US",
			publisher: { "@id": BUSINESS },
		},
		{
			"@type": "FAQPage",
			"@id": `${SITE}#faq`,
			mainEntity: FAQ.map(({ question, answer }) => ({
				"@type": "Question",
				name: question,
				acceptedAnswer: { "@type": "Answer", text: answer },
			})),
		},
	],
};

export default function StructuredData() {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
		/>
	);
}
