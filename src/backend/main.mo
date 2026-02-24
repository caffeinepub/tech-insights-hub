import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Migration "migration";

(with migration = Migration.run)
actor {
  type BlogPost = {
    id : Nat;
    title : Text;
    content : Text;
    excerpt : Text;
    author : Text;
    publicationDate : Time.Time;
    categories : [Text];
  };

  module BlogPost {
    public func compareByDate(a : BlogPost, b : BlogPost) : Order.Order {
      if (a.publicationDate < b.publicationDate) { #less } else if (a.publicationDate > b.publicationDate) {
        #greater;
      } else { Text.compare(a.title, b.title) };
    };
  };

  let blogPosts = Map.empty<Nat, BlogPost>();
  let categories = [
    "AI",
    "Cybersecurity",
    "Cloud Computing",
    "Software Development",
    "Emerging Tech",
  ];
  var nextPostId = 0;

  public shared ({ caller }) func addBlogPost(title : Text, content : Text, excerpt : Text, author : Text, categories : [Text]) : async Nat {
    let newPost : BlogPost = {
      id = nextPostId;
      title;
      content;
      excerpt;
      author;
      publicationDate = Time.now();
      categories;
    };
    blogPosts.add(nextPostId, newPost);
    nextPostId += 1;
    nextPostId - 1;
  };

  public query ({ caller }) func getAllPosts() : async [BlogPost] {
    blogPosts.values().toArray().sort(BlogPost.compareByDate);
  };

  public query ({ caller }) func getPostsByCategory(category : Text) : async [BlogPost] {
    blogPosts.values().toArray().filter(
      func(post) {
        post.categories.find(func(cat) { Text.equal(cat, category) }) != null;
      }
    ).sort(BlogPost.compareByDate);
  };

  public query ({ caller }) func searchPosts(queryText : Text) : async [BlogPost] {
    blogPosts.values().toArray().filter(
      func(post) {
        post.title.contains(#text queryText) or post.content.contains(#text queryText);
      }
    );
  };

  public query ({ caller }) func getCategories() : async [Text] {
    categories;
  };

  public shared ({ caller }) func initializeSamplePosts() : async () {
    if (nextPostId > 0) {
      Runtime.trap("Cannot initialize, posts already exist");
    };

    let posts : [(Text, Text, Text, Text, [Text])] = [
      (
        "AI in Everyday Life: Transformations You Didn't Notice",
        "Artificial Intelligence (AI) is revolutionizing the world around us... (full content here)",
        "Explore how AI is subtly transforming everyday life beyond tech hubs.",
        "Jane Doe",
        ["AI"],
      ),
      (
        "Demystifying Cloud Security for Small Businesses",
        "Cloud computing offers incredible advantages, but security remains... (full content here)",
        "Learn how small businesses can secure their cloud environments effectively.",
        "John Smith",
        ["Cloud Computing", "Cybersecurity"],
      ),
      (
        "5 Programming Languages Every Developer Should Know in 2024",
        "Staying current with programming languages is key to success... (full content here)",
        "Discover which programming languages are essential for modern developers.",
        "Alex Johnson",
        ["Software Development", "Emerging Tech"],
      ),
      (
        "The Future of Quantum Computing: What Lies Ahead",
        "Quantum computing promises to revolutionize processing power... (full content here)",
        "Dive into the potential future impact of quantum computing.",
        "Emily Williams",
        ["Emerging Tech"],
      ),
      (
        "AI Ethics: Balancing Innovation with Responsibility",
        "As AI systems become more powerful, ethical concerns are... (full content here)",
        "Understand the ethical considerations surrounding AI advancements.",
        "Michael Brown",
        ["AI", "Emerging Tech"],
      ),
      (
        "Cybersecurity Best Practices for Remote Workers",
        "Remote work is here to stay, but it introduces... (full content here)",
        "Protect your organization's data with these remote work cybersecurity tips.",
        "Sarah Lee",
        ["Cybersecurity"],
      ),
      (
        "Machine Learning vs. Deep Learning: Key Differences Explained",
        "While often used interchangeably, machine learning and deep learning... (full content here)",
        "Learn the distinctions between machine learning and deep learning.",
        "David Kim",
        ["AI"],
      ),
      (
        "The Rise of Edge Computing in IoT Devices",
        "Edge computing is transforming how IoT devices process data... (full content here)",
        "Explore the benefits of edge computing in the IoT era.",
        "Laura Chen",
        ["Cloud Computing", "Emerging Tech"],
      ),
      (
        "Automating Routine Tasks with AI Tools",
        "AI-powered automation is streamlining everyday tasks... (full content here)",
        "Discover how to leverage AI tools for productivity and efficiency.",
        "James Patel",
        ["AI", "Software Development"],
      ),
      (
        "The State of Tech in 2024: Trends to Watch",
        "Technology is evolving at an unprecedented pace... (full content here)",
        "Stay ahead with the top tech trends predicted for 2024.",
        "Olivia Martinez",
        ["Emerging Tech", "Software Development"],
      ),
      (
        "The Evolution of Cyber Attacks: Staying Ahead",
        "Cyber attacks are constantly evolving, requiring organizations... (full content here)",
        "Learn how to stay ahead of cyber threats with proactive measures.",
        "Robert Wilson",
        ["Cybersecurity"],
      ),
      (
        "AI-Powered Healthcare: Revolutionizing Patient Care",
        "Artificial Intelligence is making significant inroads in the healthcare industry... (full content here)",
        "Discover how AI is transforming patient care and medical research.",
        "Samantha Lee",
        ["AI", "Emerging Tech"],
      ),
      (
        "The Growing Importance of Data Privacy",
        "With the rise of digital technologies, data privacy has become a critical issue... (full content here)",
        "Understand the importance of protecting personal data in the digital age.",
        "Mark Thompson",
        ["Cybersecurity"],
      ),
      (
        "AI and Cybersecurity: A Powerful Combination",
        "The integration of AI with cybersecurity is enhancing threat detection... (full content here)",
        "Exploring the synergy between artificial intelligence and cybersecurity.",
        "Jessica Miller",
        ["AI", "Cybersecurity"],
      ),
      (
        "The Impact of 5G on Internet of Things (IoT)",
        "5G technology is revolutionizing the Internet of Things (IoT)... (full content here)",
        "Learn how 5G is transforming connectivity and data transfer.",
        "Brian Anderson",
        ["Emerging Tech"],
      ),
      (
        "Cloud Security Challenges and Solutions",
        "As businesses move to the cloud, security remains a top concern... (full content here)",
        "Explore effective solutions to address cloud security challenges.",
        "Rebecca Turner",
        ["Cloud Computing", "Cybersecurity"],
      ),
      (
        "AI in Financial Services: Enhancing Security",
        "AI is revolutionizing the financial services industry by... (full content here)",
        "Enhance security and risk management with AI in finance.",
        "William Smith",
        ["AI", "Emerging Tech"],
      ),
      (
        "Cybersecurity in the Age of Remote Work",
        "Remote work has introduced new cybersecurity challenges... (full content here)",
        "Learn strategies to secure remote work environments.",
        "Emily Davis",
        ["Cybersecurity"],
      ),
      (
        "AI for Personalized Marketing",
        "Artificial Intelligence is enabling businesses to personalize marketing... (full content here)",
        "Discover how AI can enhance customer experiences.",
        "Sarah Johnson",
        ["AI", "Software Development"],
      ),
      (
        "The Rise of Blockchain Technology",
        "Blockchain technology is gaining traction across various industries... (full content here)",
        "Explore the potential applications of blockchain in different sectors.",
        "Michael Brown",
        ["Emerging Tech"],
      ),
    ];

    for ((title, content, excerpt, author, cats) in posts.values()) {
      ignore await addBlogPost(title, content, excerpt, author, cats);
    };
  };
};
