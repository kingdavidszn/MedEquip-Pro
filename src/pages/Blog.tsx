import { useState } from "react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { blogPosts, blogCategories } from "@/data/blog";
import { BookOpen } from "lucide-react";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="flex flex-col">
      <SectionWrapper className="bg-muted/50">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" />
            <span className="text-sm font-medium">Knowledge Center</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Blog & Resources</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with the latest in medical equipment, healthcare trends, and industry insights
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="space-y-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {blogCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found in this category.</p>
            </div>
          )}
        </div>
      </SectionWrapper>
    </div>
  );
}
