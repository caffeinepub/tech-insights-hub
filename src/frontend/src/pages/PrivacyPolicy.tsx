import SEOHead from '../components/SEOHead';

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Read Tech Insights Hub's privacy policy to understand how we collect, use, and protect your personal information."
        keywords="privacy policy, data protection, user privacy, GDPR, CCPA"
      />

      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </header>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                At Tech Insights Hub, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. We understand that privacy is important to you, and we want to be transparent about our practices. By using our website, you consent to the data practices described in this policy. If you do not agree with the terms of this Privacy Policy, please do not access or use our website.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Information We Collect</h2>
              <h3 className="text-2xl font-semibold mb-3">Personal Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                We may collect personal information that you voluntarily provide to us when you contact us through our contact form, subscribe to our newsletter, or interact with our website. This information may include your name, email address, phone number, and any other information you choose to provide. We collect this information only when you explicitly provide it to us, and we use it solely for the purposes for which it was provided, such as responding to your inquiries or sending you updates about our content.
              </p>

              <h3 className="text-2xl font-semibold mb-3 mt-6">Automatically Collected Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                When you visit our website, we automatically collect certain information about your device and browsing behavior. This may include your IP address, browser type, operating system, referring URLs, pages viewed, time spent on pages, and other diagnostic data. We use this information to analyze trends, administer the website, track user movements, and gather demographic information. This data helps us understand how visitors use our website and allows us to improve our content and user experience.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect for various purposes, including to provide, maintain, and improve our website and services; to respond to your comments, questions, and requests; to send you technical notices, updates, security alerts, and support messages; to communicate with you about products, services, offers, and events; to monitor and analyze trends, usage, and activities in connection with our website; to detect, prevent, and address technical issues and security vulnerabilities; and to comply with legal obligations and protect our rights and interests.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We may also use your information to personalize your experience on our website, such as by remembering your preferences and providing content that is relevant to your interests. We do not sell, rent, or trade your personal information to third parties for their marketing purposes. Any use of your information is limited to the purposes described in this Privacy Policy and is conducted in accordance with applicable data protection laws.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Cookies and Tracking Technologies</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use cookies and similar tracking technologies to track activity on our website and store certain information. Cookies are small data files that are placed on your device when you visit a website. They help us recognize your browser and capture certain information about your preferences and browsing behavior. We use both session cookies (which expire when you close your browser) and persistent cookies (which remain on your device until deleted or expired).
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website. We also use web beacons, pixel tags, and other tracking technologies to collect information about your interactions with our website and emails. These technologies help us measure the effectiveness of our content and understand user behavior.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Third-Party Services and Advertising</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may use third-party service providers to help us operate our website and deliver our services. These providers may have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose. We may also display advertisements on our website through third-party advertising networks, including Google AdSense. These advertising partners may use cookies and other tracking technologies to collect information about your visits to our website and other websites in order to provide advertisements about goods and services that may be of interest to you.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Google AdSense uses cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google's Ads Settings or by visiting the Network Advertising Initiative opt-out page. Please note that opting out of personalized advertising does not mean you will no longer see ads; it means the ads you see will be less relevant to your interests.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include encryption, secure servers, access controls, and regular security assessments. However, please be aware that no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security. While we strive to protect your personal information, you acknowledge that you provide your information at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Your Rights and Choices</h2>
              <p className="text-muted-foreground leading-relaxed">
                Depending on your location, you may have certain rights regarding your personal information under applicable data protection laws, including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA). These rights may include the right to access, correct, or delete your personal information; the right to restrict or object to our processing of your information; the right to data portability; and the right to withdraw consent where we rely on consent as the legal basis for processing.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                To exercise any of these rights, please contact us using the information provided at the end of this policy. We will respond to your request within a reasonable timeframe and in accordance with applicable law. Please note that we may need to verify your identity before processing your request, and certain information may be exempt from such requests under applicable law. If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website is not intended for children under the age of 13, and we do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13 without parental consent, we will take steps to delete that information as soon as possible. If you believe we have collected information from a child under 13, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">International Data Transfers</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ from those in your jurisdiction. If you are located outside the United States and choose to provide information to us, please note that we transfer the information to the United States and process it there. By using our website, you consent to the transfer of your information to the United States and other countries where we operate.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this policy. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of our website after any changes to this Privacy Policy constitutes your acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at contact@techinsightshub.com. We are committed to addressing your concerns and will respond to your inquiry as promptly as possible. You can also reach us by mail at Tech Insights Hub, 123 Tech Street, San Francisco, CA 94105, United States.
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
