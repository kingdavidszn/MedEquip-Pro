import { SectionWrapper } from "@/components/SectionWrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, Target, Award, TrendingUp, Globe, GraduationCap, Briefcase } from "lucide-react";
import { teamMembers } from "@/data/team";

export default function About() {
  return (
    <div className="flex flex-col">
      <SectionWrapper className="bg-muted/50">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold">About MedEquip Pro</h1>
          <p className="text-xl text-muted-foreground">
            Your trusted partner in medical equipment excellence
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground">
              Founded with a vision to revolutionize healthcare in West Africa, MedEquip Pro has grown to become a leading supplier of medical and diagnostic equipment. Our journey began with a simple mission: to make world-class healthcare technology accessible to medical facilities across the region.
            </p>
            <p className="text-muted-foreground">
              Over the years, we've built strong partnerships with renowned international manufacturers and established a reputation for quality, reliability, and exceptional customer service. Today, we serve hundreds of hospitals, clinics, and healthcare facilities, helping them deliver better patient outcomes.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground mt-2">Satisfied Clients</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-4xl font-bold text-primary">1000+</p>
                  <p className="text-sm text-muted-foreground mt-2">Products Delivered</p>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <Activity className="h-48 w-48 text-primary/20" />
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-muted/50">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the market leader for excellent diagnostic solutions in West Africa, setting the standard for quality and innovation.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary">
                <Activity className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Our Mission</h3>
              <p className="text-muted-foreground">
                To enhance patient care through high-quality diagnostic instruments, PPE, and medical devices, backed by exceptional service.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="pt-6 space-y-4">
              <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Our Values</h3>
              <p className="text-muted-foreground">
                Quality, integrity, innovation, and customer satisfaction guide everything we do in serving the healthcare community.
              </p>
            </CardContent>
          </Card>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Partner With Us</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="shrink-0">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Globe className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Global Partnerships</h3>
                <p className="text-muted-foreground">
                  We collaborate with leading manufacturers worldwide to bring you the latest innovations in medical technology. Our partnerships ensure you receive genuine, certified equipment.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
                <p className="text-muted-foreground">
                  Our team of experienced professionals includes biomedical engineers, technical specialists, and customer service experts dedicated to supporting your needs.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Continuous Improvement</h3>
                <p className="text-muted-foreground">
                  We constantly update our product portfolio and services to meet evolving healthcare needs, ensuring you stay at the forefront of medical technology.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="shrink-0">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Award className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  All our products meet international standards including CE, ISO, and FDA certifications. We conduct rigorous quality checks before delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper className="bg-muted/50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Expert Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our team of experienced professionals brings decades of combined expertise in medical technology, healthcare management, and customer service
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-sm text-primary font-medium">{member.title}</p>
                </div>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold">Areas of Expertise</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {member.expertise.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold">Qualifications</span>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {member.qualifications.map((qual, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2 text-primary">•</span>
                          <span>{qual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
