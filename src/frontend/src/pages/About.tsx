import LazyImage from '../components/LazyImage';
import SEOHead from '../components/SEOHead';

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about Tech Insights Hub - our mission, team, and commitment to delivering high-quality technology content and insights."
        keywords="about tech insights hub, technology blog, tech journalism, expert analysis"
      />

      <article className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Header */}
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Tech Insights Hub</h1>
            <p className="text-xl text-muted-foreground">
              Your trusted source for technology insights and expert analysis
            </p>
          </header>

          {/* Featured Image */}
          <div className="mb-12">
            <LazyImage
              src="/assets/generated/about-illustration.dim_800x600.png"
              alt="Technology network illustration"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                At Tech Insights Hub, we are dedicated to demystifying the complex world of technology and making it accessible to everyone. Our mission is to provide high-quality, accurate, and timely information about the latest developments in artificial intelligence, cybersecurity, cloud computing, software development, and emerging technologies. We believe that understanding technology is essential in today's digital age, and we strive to empower our readers with the knowledge they need to make informed decisions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Founded by a team of passionate technology enthusiasts and industry professionals, Tech Insights Hub has grown into a trusted resource for individuals, businesses, and organizations seeking reliable technology information. We are committed to maintaining the highest standards of journalistic integrity, ensuring that every article we publish is thoroughly researched, fact-checked, and written with our readers' best interests in mind. Our goal is not just to report on technology trends but to provide context, analysis, and practical insights that help our audience navigate the rapidly evolving tech landscape.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Our Team</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our editorial team consists of experienced technology journalists, software engineers, cybersecurity experts, and industry analysts who bring diverse perspectives and deep expertise to every article. Each member of our team has spent years working in their respective fields, giving them firsthand knowledge of the challenges, opportunities, and innovations shaping the technology sector. This combination of practical experience and journalistic skill allows us to deliver content that is both technically accurate and engaging for readers of all backgrounds.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We pride ourselves on our collaborative approach to content creation. Every article goes through a rigorous editorial process that includes research, writing, peer review, and fact-checking. Our writers work closely with subject matter experts to ensure that complex technical concepts are explained clearly and accurately. We also maintain strong relationships with technology companies, research institutions, and industry leaders, giving us access to exclusive insights and early information about emerging trends and innovations.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Our Expertise</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tech Insights Hub covers a wide range of technology topics, with particular focus on areas that are transforming industries and society. Our artificial intelligence coverage explores machine learning algorithms, neural networks, natural language processing, and the ethical implications of AI systems. In cybersecurity, we provide practical advice on protecting digital assets, understanding threat landscapes, and implementing security best practices. Our cloud computing articles examine infrastructure solutions, platform services, and strategies for digital transformation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Software development is another core area of expertise, where we discuss programming languages, development frameworks, agile methodologies, and best practices for building robust applications. We also keep our readers informed about emerging technologies such as blockchain, quantum computing, Internet of Things, and augmented reality. Our content ranges from beginner-friendly introductions to in-depth technical analyses, ensuring that we serve readers at all levels of technical proficiency.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground leading-relaxed">
                Integrity, accuracy, and transparency are the cornerstones of everything we do at Tech Insights Hub. We are committed to providing unbiased, fact-based reporting that serves the public interest. We clearly distinguish between news reporting, analysis, and opinion pieces, and we always disclose any potential conflicts of interest. Our editorial independence is paramount – we do not allow commercial considerations to influence our content, and we maintain strict separation between our editorial and business operations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We also value accessibility and inclusivity. Technology should be for everyone, and we work hard to make our content understandable and relevant to diverse audiences. We avoid unnecessary jargon, provide clear explanations of technical terms, and use real-world examples to illustrate complex concepts. We welcome feedback from our readers and continuously strive to improve our content based on their needs and interests. Our commitment to excellence drives us to stay current with the latest developments, maintain high editorial standards, and deliver value to our community every day.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tech Insights Hub is more than just a publication – it's a community of curious minds, technology professionals, and lifelong learners who share a passion for innovation and discovery. We encourage our readers to engage with our content, share their perspectives, and contribute to the conversation about technology's role in shaping our future. Whether you're a seasoned IT professional, a student exploring career options, or simply someone interested in understanding how technology impacts daily life, you'll find valuable insights and practical information here.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We invite you to explore our extensive library of articles, follow us for regular updates, and reach out with questions, suggestions, or story ideas. Your feedback helps us improve and ensures that we continue to deliver the content that matters most to you. Thank you for choosing Tech Insights Hub as your trusted source for technology news and analysis. Together, we can navigate the exciting and ever-changing world of technology with confidence and understanding.
              </p>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
