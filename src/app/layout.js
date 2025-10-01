"use client";
import "./globals.css";
import Script from "next/script";
import { useEffect, useState } from "react";

export const metadata = {
	title: "Booking System",
	description: "Simple Next.js booking system using JSON storage",
	icons: {
		icon: "/favicon.ico",
	},
};

export default function RootLayout({ children }) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

	return (
        <html lang="en" suppressHydrationWarning>
			<head>
				<Script id="sanitize-theme" strategy="beforeInteractive">
					{`(function(){
						try {
							var html = document.documentElement;
							html && html.removeAttribute && html.removeAttribute('native-dark-active');
							html && html.removeAttribute && html.removeAttribute('temporarily-dark-simple');
                            var styles = Array.prototype.slice.call(document.getElementsByTagName('style'));
                            styles.forEach(function(el){
                                try {
                                    var hasInjectedClass = el && el.classList && el.classList.contains('native-dark-class-modified');
                                    var looksInjected = false;
                                    try {
                                        var txt = (el.textContent || "").toLowerCase();
                                        looksInjected = txt.indexOf('native-dark') !== -1 || txt.indexOf('color-scheme') !== -1;
                                    } catch(_){}
                                    if (hasInjectedClass || looksInjected) {
                                        el.parentNode && el.parentNode.removeChild(el);
                                    }
                                } catch(_){}
                            });
						} catch (e) {}
					})();`}
				</Script>
			</head>
            <body className="antialiased" suppressHydrationWarning>
                <div className="mx-auto max-w-5xl p-6">
                    {isMounted ? children : null}
                </div>
			</body>
		</html>
	);
}


