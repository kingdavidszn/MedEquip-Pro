import { useState } from "react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products, productCategories, Product } from "@/data/products";
import { Link } from "react-router-dom";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="flex flex-col">
      <SectionWrapper className="bg-muted/50">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold">Our Products</h1>
          <p className="text-xl text-muted-foreground">
            Browse our extensive catalog of medical equipment and supplies
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="space-y-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {productCategories.map((category) => (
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

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product: Product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden rounded-t-lg">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="text-xs text-muted-foreground mb-2">{product.category}</div>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-1 text-sm">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start text-muted-foreground">
                        <span className="mr-2 text-primary">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full">
                    <Link to="/contact">Request Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Can't Find What You Need?</h2>
          <p className="text-lg opacity-90">
            We have access to a wide network of suppliers. Contact us with your requirements, and we'll source it for you.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </SectionWrapper>
    </div>
  );
}
