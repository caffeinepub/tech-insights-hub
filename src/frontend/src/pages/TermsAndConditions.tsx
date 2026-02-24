import SEOHead from '../components/SEOHead';

export default function TermsAndConditions() {
  return (
    <>
      <SEOHead
        title="Terms and Conditions"
        description="Read the terms and conditions for using Tech Insights Hub, including user obligations, intellectual property rights, and liability limitations."
        keywords="terms and conditions, terms of service, user agreement, website terms"
      />

      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms and Conditions</h1>
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </header>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-4">Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Tech Insights Hub. These Terms and Conditions ("Terms") govern your access to and use of our website, including any content, functionality, and services offered on or through the website. By accessing or using our website, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these Terms, you must not access or use our website. We reserve the right to modify these Terms at any time, and your continued use of the website following any changes constitutes your acceptance of the modified Terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Use of Our Website</h2>
              <h3 className="text-2xl font-semibold mb-3">Permitted Use</h3>
              <p className="text-muted-foreground leading-relaxed">
                You may use our website for lawful purposes only and in accordance with these Terms. You agree not to use the website in any way that violates any applicable federal, state, local, or international law or regulation; for the purpose of exploiting, harming, or attempting to exploit or harm minors in any way; to transmit or procure the sending of any advertising or promotional material without our prior written consent; to impersonate or attempt to impersonate Tech Insights Hub, our employees, another user, or any other person or entity; or to engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the website.
              </p>

              <h3 className="text-2xl font-semibold mb-3 mt-6">Prohibited Activities</h3>
              <p className="text-muted-foreground leading-relaxed">
                You agree not to use the website to upload, post, transmit, or otherwise make available any content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable; to interfere with or disrupt the website or servers or networks connected to the website; to attempt to gain unauthorized access to any portion of the website or any other systems or networks connected to the website; to use any robot, spider, scraper, or other automated means to access the website for any purpose without our express written permission; or to introduce any viruses, trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Intellectual Property Rights</h2>
              <h3 className="text-2xl font-semibold mb-3">Our Content</h3>
              <p className="text-muted-foreground leading-relaxed">
                The website and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by Tech Insights Hub, its licensors, or other providers of such material and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws. You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without our prior written consent.
              </p>

              <h3 className="text-2xl font-semibold mb-3 mt-6">User Content</h3>
              <p className="text-muted-foreground leading-relaxed">
                If you submit, post, or transmit any content to our website (such as comments, feedback, or suggestions), you grant us a non-exclusive, royalty-free, perpetual, irrevocable, and fully sublicensable right to use, reproduce, modify, adapt, publish, translate, create derivative works from, distribute, and display such content throughout the world in any media. You represent and warrant that you own or control all rights in and to the content you submit and that the content does not violate these Terms or any applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">User Accounts and Registration</h2>
              <p className="text-muted-foreground leading-relaxed">
                Currently, our website does not require user registration or account creation to access content. However, if we introduce user accounts in the future, you will be responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account or any other breach of security. We reserve the right to disable any user account at any time in our sole discretion for any or no reason, including if we believe you have violated these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Third-Party Links and Content</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to third-party websites or services that are not owned or controlled by Tech Insights Hub. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You acknowledge and agree that we shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such third-party websites or services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We strongly advise you to read the terms and conditions and privacy policies of any third-party websites or services that you visit. The inclusion of any link does not imply endorsement by Tech Insights Hub of the linked site or service. Your use of any third-party website or service is at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Disclaimer of Warranties</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your use of the website is at your sole risk. The website is provided on an "AS IS" and "AS AVAILABLE" basis without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance. Tech Insights Hub does not warrant that the website will function uninterrupted, secure, or available at any particular time or location; that any defects or errors will be corrected; that the website is free of viruses or other harmful components; or that the results of using the website will meet your requirements.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the fullest extent permitted by applicable law, in no event shall Tech Insights Hub, its affiliates, licensors, service providers, employees, agents, officers, or directors be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the website; any conduct or content of any third party on the website; any content obtained from the website; or unauthorized access, use, or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence), or any other legal theory, whether or not we have been informed of the possibility of such damage.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Some jurisdictions do not allow the exclusion or limitation of certain warranties or the limitation or exclusion of liability for incidental or consequential damages. Accordingly, some of the above limitations may not apply to you. In such jurisdictions, our liability will be limited to the greatest extent permitted by law.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Indemnification</h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to defend, indemnify, and hold harmless Tech Insights Hub and its affiliates, licensors, and service providers, and their respective officers, directors, employees, contractors, agents, licensors, suppliers, successors, and assigns from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the website, including but not limited to any content you submit or transmit through the website, your use of any information obtained from the website, or your violation of any rights of another person or entity.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Governing Law and Dispute Resolution</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms and any dispute or claim arising out of or related to these Terms or the website shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions. Any legal action or proceeding arising under these Terms will be brought exclusively in the federal or state courts located in San Francisco County, California, and you hereby irrevocably consent to the personal jurisdiction and venue of such courts.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify or replace these Terms at any time at our sole discretion. If we make material changes to these Terms, we will notify you by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the website following the posting of revised Terms means that you accept and agree to the changes. We encourage you to review these Terms periodically to stay informed about our terms and conditions.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms, please contact us at contact@techinsightshub.com or by mail at Tech Insights Hub, 123 Tech Street, San Francisco, CA 94105, United States. We will make every effort to respond to your inquiry in a timely manner.
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
