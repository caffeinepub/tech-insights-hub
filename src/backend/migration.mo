import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Text "mo:core/Text";

module {
  type BlogPost = {
    id : Nat;
    title : Text;
    content : Text;
    excerpt : Text;
    author : Text;
    publicationDate : Int;
    categories : [Text];
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Int;
  };

  type OldActor = {
    blogPosts : Map.Map<Nat, BlogPost>;
    contactMessages : List.List<ContactMessage>;
    categories : [Text];
    nextPostId : Nat;
  };

  type NewActor = {
    blogPosts : Map.Map<Nat, BlogPost>;
    categories : [Text];
    nextPostId : Nat;
  };

  public func run(old : OldActor) : NewActor {
    {
      blogPosts = old.blogPosts;
      categories = [
        "AI",
        "Cybersecurity",
        "Cloud Computing",
        "Software Development",
        "Emerging Tech",
      ];
      nextPostId = old.nextPostId;
    };
  };
};
