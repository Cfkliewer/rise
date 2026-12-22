import { FAQ } from "./faq";
import { OFFER } from "./new-year/offer";

const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": ["Organization", "ExerciseGym"],
			"@id": "https://www.822athletics.com/#business",
			name: "822 Athletics",
			alternateName: "822 Athletics Edmond",
			url: "https://www.822athletics.com/",
			logo: {
				"@type": "ImageObject",
				url: "https://www.822athletics.com/rise-logo.png",
				width: 1152,
				height: 833,
			},
			image: "https://www.822athletics.com/banner-md.png",
			description:
				"Family-friendly group fitness gym in Edmond offering group classes, nutrition guidance, and personal coaching for all fitness levels.",
			telephone: "+1-405-361-3471",
			email: "crossfit822@gmail.com",
			priceRange: "$$",
			address: {
				"@type": "PostalAddress",
				streetAddress: "14310 N. Lincoln Blvd., Ste. 300",
				addressLocality: "Edmond",
				addressRegion: "OK",
				postalCode: "73013",
				addressCountry: "US",
			},
			sameAs: [
				"https://www.facebook.com/822athletics",
				"https://www.instagram.com/822athletics",
				"https://www.tiktok.com/@822athletics",
			],
			makesOffer: {
				"@type": "Offer",
				name: `${OFFER.headline} ${OFFER.name}`,
				description:
					"New Year gym offer in Edmond, OK: 6 weeks of unlimited coach-led classes with nutrition guidance, accountability and support. All fitness levels welcome. Starts January 4.",
				price: OFFER.price.toFixed(2),
				priceCurrency: "USD",
				availability: "https://schema.org/InStock",
				url: "https://www.822athletics.com/",
				itemOffered: {
					"@type": "Service",
					name: "6-Week January Kickstart Program",
					serviceType: "Group fitness program",
					areaServed: { "@type": "City", name: "Edmond" },
				},
			},
		},
		{
			"@type": "WebSite",
			"@id": "https://www.822athletics.com/#website",
			url: "https://www.822athletics.com/",
			name: "822 Athletics",
			publisher: { "@id": "https://www.822athletics.com/#business" },
		},
		{
			"@type": "FAQPage",
			"@id": "https://www.822athletics.com/#faq",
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
