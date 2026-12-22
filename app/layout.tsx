import { Metadata } from "next";
import Script from "next/script";
import { Barlow_Condensed, Bebas_Neue, Permanent_Marker } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
	weight: ["400", "600", "700"],
	subsets: ["latin"],
	display: "swap",
	variable: "--font-barlow",
});

const bebas = Bebas_Neue({
	weight: "400",
	subsets: ["latin"],
	display: "swap",
	variable: "--font-bebas",
});

const marker = Permanent_Marker({
	weight: "400",
	subsets: ["latin"],
	display: "swap",
	variable: "--font-marker",
});

const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
const title = "Gym in Edmond, OK | $99 New Year Kickstart | 822 Athletics";
const description =
	"Keep your New Year's resolution: 6 weeks of unlimited coach-led classes plus nutrition guidance for $99 at our Edmond, OK gym. Beginners welcome. Starts Jan 4.";

export const metadata: Metadata = {
	metadataBase: new URL("https://www.822athletics.com"),
	title,
	description,
	alternates: { canonical: "/" },
	robots: { index: true, follow: true },
	openGraph: {
		type: "website",
		siteName: "822 Athletics",
		title,
		description,
		url: "/",
		locale: "en_US",
		images: [
			{
				url: "/new-year-share.jpg",
				width: 1200,
				height: 630,
				alt: "New Year. Stronger You. January Kickstart at 822 Athletics in Edmond, OK: 6 weeks of unlimited classes for $99",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/new-year-share.jpg"],
	},
	...(googleSiteVerification
		? { verification: { google: googleSiteVerification } }
		: {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className={`${barlow.variable} ${bebas.variable} ${marker.variable} ${barlow.className}`}>
				{children}
				<Script
					src="https://www.googletagmanager.com/gtag/js?id=G-SWGFTD0ZF4"
					strategy="afterInteractive"
				/>
				<Script id="google-analytics" strategy="afterInteractive">
					{`
					window.dataLayer = window.dataLayer || [];
					function gtag(){dataLayer.push(arguments);}
					gtag('js', new Date());
					gtag('config', 'G-SWGFTD0ZF4');
				`}
				</Script>
				{clarityProjectId && (
					<Script id="microsoft-clarity" strategy="afterInteractive">
						{`(function(c,l,a,r,i,t,y){
							c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
							t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
							y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
						})(window,document,"clarity","script",${JSON.stringify(clarityProjectId)});`}
					</Script>
				)}
			</body>
		</html>
	);
}
