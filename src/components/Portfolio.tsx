import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail, Star, TrendingUp, Users, Zap } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen py-8 px-4 space-y-12 max-w-6xl mx-auto font-body">
      {/* Hero Section */}
      <section className="text-center py-16 relative animate-fade-in">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary-accent/5 rounded-2xl -z-10"></div>
        <div className="mb-4 animate-fade-in-up">
          <span className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4 animate-scale-in">
            MSc Digital Marketing Strategy • Trinity College Dublin
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold font-heading gradient-text mb-6 animate-fade-in-up">
          Growth Starts with Strategy.
          <br />
          <span className="text-4xl md:text-5xl text-muted-foreground">
            Strategy Starts with Sreyaa.
          </span>
        </h1>
        <p className="text-2xl md:text-3xl font-semibold font-heading text-primary mb-4 animate-fade-in-up">
          Turning Strategy into Storytelling
        </p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up">
          I help brands unlock growth through data-driven campaigns,
          friction-free user journeys, and content that converts. Ready to scale
          what matters?
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-scale-in">
          <Button
            variant="contact"
            size="lg"
            className="hero-button hover:scale-105 transition-all duration-300"
            asChild
          >
            <a href="mailto:sreyaaa439@gmail.com">
              <Mail className="mr-2" /> Let's Build Something Bold
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="hover:scale-105 transition-all duration-300"
            asChild
          >
            <a
              href="https://www.linkedin.com/in/sreyaa-pk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2" /> View My Journey
            </a>
          </Button>
        </div>
      </section>

      {/* About Me */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-slide-in-left">
            The Story Behind the Strategy
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <p className="text-xl font-semibold font-heading text-secondary-accent">
                "Growth isn't about throwing spaghetti at the wall—it's about
                understanding the wall."
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a curious-minded strategist who believes the best campaigns
                start with understanding people, not just personas. My MSc in
                Digital Marketing Strategy from Trinity College Dublin gave me
                the framework, but real-world projects taught me the finesse.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 hover:translate-x-2 transition-all duration-300">
                  <div className="w-2 h-2 bg-primary rounded-full animate-float"></div>
                  <span className="text-lg">
                    Bridging data and creativity across health, wellness, FMCG,
                    and tech
                  </span>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-all duration-300">
                  <div className="w-2 h-2 bg-secondary-accent rounded-full animate-float"></div>
                  <span className="text-lg">
                    Product-led growth advocate with UX-first mindset
                  </span>
                </div>
                <div className="flex items-center gap-3 hover:translate-x-2 transition-all duration-300">
                  <div className="w-2 h-2 bg-info rounded-full animate-float"></div>
                  <span className="text-lg">
                    Fast learner who turns insights into action
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center animate-scale-in">
              <div className="w-40 h-40 mx-auto bg-gradient-to-br from-primary to-secondary-accent rounded-full flex items-center justify-center text-white text-3xl font-bold font-heading mb-4 shadow-lg hover:scale-110 transition-all duration-500">
                S
              </div>
              <p className="text-lg font-semibold font-heading text-primary mb-2">
                Sreyaa PK
              </p>
              <p className="text-muted-foreground italic">
                "Ready to scale campaigns that matter"
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 hover:scale-105 transition-all duration-300"
                asChild
              >
                <a href="mailto:sreyaaa439@gmail.com">Quick Chat?</a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Core Skills */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            What Powers My Growth Engine
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "The perfect blend of strategic thinking, creative execution, and
            technical know-how."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            Every tool in my arsenal serves one purpose: driving results that
            matter. From campaign strategy to UX optimization, I bridge the gap
            between data and creativity to unlock sustainable growth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { skill: "Campaign Strategy", level: "Expert" },
              { skill: "UX Journey Mapping", level: "Advanced" },
              { skill: "Google Ads", level: "Certified" },
              { skill: "Content Creation", level: "Expert" },
              { skill: "WordPress", level: "Advanced" },
              { skill: "Pitch Decks", level: "Expert" },
              { skill: "AI Tools", level: "Power User" },
              { skill: "MarTech Stack", level: "Advanced" },
              { skill: "B2B Strategy", level: "Growing" },
            ].map((item, index) => (
              <div
                key={item.skill}
                className="skill-badge group hover:scale-105 transition-all hover:translate-x-2 duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium text-lg">{item.skill}</span>
                  <span className="text-xs text-secondary-accent font-bold">
                    {item.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Achievements */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            Results That Speak Volumes
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "Numbers don't lie—here's what happens when strategy meets
            execution."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            Every campaign I touch transforms from concept to measurable impact.
            These aren't just metrics—they're proof that the right strategy
            drives real business growth.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="achievement-card bg-success/10 text-success border border-success/20 hover:scale-105 hover:translate-y-[-4px] transition-all duration-300 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold font-heading mb-2">+42%</div>
              <div className="text-lg font-semibold font-heading mb-1">
                Engagement Boost
              </div>
              <div className="text-sm text-muted-foreground">
                Content Strategy
              </div>
            </div>
            <div className="achievement-card bg-info/10 text-info border border-info/20 hover:scale-105 hover:translate-y-[-4px] transition-all duration-300 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold font-heading mb-2">+18%</div>
              <div className="text-lg font-semibold font-heading mb-1">
                CTR Improvement
              </div>
              <div className="text-sm text-muted-foreground">
                Ad Optimization
              </div>
            </div>
            <div className="achievement-card bg-warning/10 text-warning border border-warning/20 hover:scale-105 hover:translate-y-[-4px] transition-all duration-300 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold font-heading mb-2">-27%</div>
              <div className="text-lg font-semibold font-heading mb-1">
                Story Exit Rate
              </div>
              <div className="text-sm text-muted-foreground">
                UX Enhancement
              </div>
            </div>
            <div className="achievement-card bg-primary/10 text-primary border border-primary/20 hover:scale-105 hover:translate-y-[-4px] transition-all duration-300 p-6 rounded-lg text-center">
              <div className="text-4xl font-bold font-heading mb-2">20+</div>
              <div className="text-lg font-semibold font-heading mb-1">
                Strategic Proposals
              </div>
              <div className="text-sm text-muted-foreground">
                Business Growth
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Case Studies */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            Strategic Wins in Action
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "Real brands. Real challenges. Real results."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            Here's how strategic thinking translates to measurable impact across
            different industries and growth stages. Every project taught me
            something new about turning challenges into opportunities.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                brand: "Blissclub",
                challenge: "Conversion funnel optimization",
                solution: "DTC funnel roadmap with friction analysis",
                result: "Streamlined customer journey design",
                tag: "E-commerce",
              },
              {
                brand: "Laneige",
                challenge: "Market positioning clarity",
                solution: "Data-driven persona positioning strategy",
                result: "Enhanced target audience definition",
                tag: "Beauty",
              },
              {
                brand: "Uber",
                challenge: "User experience optimization",
                solution: "Comprehensive friction-point analysis",
                result: "Identified 5 key UX improvement areas",
                tag: "Tech",
              },
              {
                brand: "Duolingo",
                challenge: "Engagement strategy",
                solution: "Moment marketing campaign framework",
                result: "Real-time engagement playbook",
                tag: "EdTech",
              },
            ].map((project, index) => (
              <Card
                key={project.brand}
                className="p-6 hover:scale-105 hover:translate-y-[-4px] transition-all duration-300 bg-subtle border-l-4 border-l-primary"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="font-bold text-2xl font-heading text-primary">
                    {project.brand}
                  </div>
                  <span className="bg-secondary-accent/10 text-secondary-accent px-3 py-1 rounded-full text-sm font-semibold">
                    {project.tag}
                  </span>
                </div>
                <div className="space-y-3 text-base">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <span className="font-semibold text-muted-foreground">
                        Challenge:
                      </span>{" "}
                      <span className="text-lg">{project.challenge}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-secondary-accent rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <span className="font-semibold text-muted-foreground">
                        Solution:
                      </span>{" "}
                      <span className="text-lg">{project.solution}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <span className="font-semibold text-success">
                        Result:
                      </span>{" "}
                      <span className="text-lg">{project.result}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center">
            <Button
              variant="outline"
              className="hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="mailto:sreyaaa439@gmail.com">
                Want to See Full Case Studies?
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* My Process */}
      <Card className="portfolio-card bg-gradient-to-r from-primary/5 to-secondary-accent/5 animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            My Growth Recipe
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "Every campaign follows this proven framework—because growth without
            strategy is just gambling."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            This isn't just a process—it's a philosophy. Each step builds on the
            last, creating campaigns that don't just launch, but soar and
            sustain.
          </p>
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center items-center gap-4 text-lg font-semibold font-heading mb-8">
              <span className="bg-primary text-primary-foreground px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300">
                1. Define
              </span>
              <span className="text-muted-foreground text-2xl">→</span>
              <span className="bg-secondary-accent text-white px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300">
                2. Research
              </span>
              <span className="text-muted-foreground text-2xl">→</span>
              <span className="bg-info text-info-foreground px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300">
                3. Create
              </span>
              <span className="text-muted-foreground text-2xl">→</span>
              <span className="bg-success text-success-foreground px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300">
                4. Execute
              </span>
              <span className="text-muted-foreground text-2xl">→</span>
              <span className="bg-warning text-warning-foreground px-6 py-3 rounded-lg shadow-md hover:scale-105 transition-all duration-300">
                5. Optimize
              </span>
            </div>
            <div className="bg-white/60 backdrop-blur rounded-lg p-8 shadow-lg text-center">
              <p className="text-primary font-bold font-heading text-xl mb-3">
                Latest Success Story:
              </p>
              <p className="text-secondary-accent font-semibold text-lg">
                +18% CTR • -27% Exit Rate • +42% Engagement
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Evolution */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            My Growth Journey
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "From strategic campaigns to hands-on execution—every role shaped my
            approach."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            My path wasn't linear, and that's exactly what makes it powerful.
            Each role taught me something new about growth-driven marketing,
            from grassroots campaign building to enterprise strategy execution.
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  role: "Marketing Assistant",
                  company: "Freight Forwarding Company",
                  location: "UK",
                  timeframe: "Present",
                  current: true,
                  impacts: [
                    "Developed and executed marketing strategies to enhance brand visibility and drive sales",
                    "Managed WordPress website, keeping content optimized and current",
                    "Analyzed customer journey to improve UX and provided actionable recommendations",
                  ],
                  skills:
                    "Marketing Strategy | WordPress | UX | Content Creation",
                },
                {
                  role: "Social Media Marketing Intern",
                  company: "Plant-Based Protein Startup",
                  location: "India",
                  timeframe: "Recent",
                  current: false,
                  impacts: [
                    "Crafted content calendars for IG, YT, LinkedIn; boosted brand awareness",
                    "Produced blogs driving +15% page traffic",
                    "Measured engagement, growth, and conversions via UTM tracking",
                  ],
                  skills:
                    "Social Media | Campaigns | Analytics | Content Creation",
                },
                {
                  role: "Business Development Intern",
                  company: "Digital Marketing Agency",
                  location: "",
                  timeframe: "Previous",
                  current: false,
                  impacts: [
                    "Identified new business opportunities and strategic partnerships",
                    "Created and pitched 20+ client proposals and tailored use cases",
                    "Prepared cost documentation for public sector clients",
                  ],
                  skills: "Business Development | Client Pitching | Strategy",
                },
                {
                  role: "Marketing Volunteer",
                  company: "NGO",
                  location: "",
                  timeframe: "Previous",
                  current: false,
                  impacts: [
                    "Contributed to campaigns to raise awareness and support the NGO's mission",
                    "Utilized digital channels to expand online reach",
                  ],
                  skills: "Digital Outreach | Awareness Campaigns",
                },
              ].map((item, index) => (
                <div key={index} className="relative">
                  {/* Timeline line */}

                  <div className="flex items-start gap-6 p-8 rounded-xl bg-gradient-to-r from-primary/5 to-secondary-accent/5 hover:from-primary/10 hover:to-secondary-accent/10 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
                    {/* Timeline dot */}
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center font-bold font-heading text-sm shadow-lg flex-shrink-0 ${
                        item.current
                          ? "bg-gradient-to-br from-success to-success/80 text-white animate-pulse"
                          : "bg-gradient-to-br from-primary to-secondary-accent text-white"
                      }`}
                    >
                      {item.current ? "NOW" : index + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-2xl font-bold font-heading text-primary mb-2">
                            {item.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
                            <span className="font-semibold text-lg">
                              {item.company}
                            </span>
                            {item.location && (
                              <>
                                <span className="text-sm">•</span>
                                <span className="text-base">
                                  {item.location}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <div
                          className={`px-4 py-2 rounded-full text-sm font-semibold ${
                            item.current
                              ? "bg-success/10 text-success border border-success/20"
                              : "bg-primary/10 text-primary border border-primary/20"
                          }`}
                        >
                          {item.timeframe}
                        </div>
                      </div>

                      {/* Impact points */}
                      <div className="space-y-3 mb-6">
                        {item.impacts.map((impact, impactIndex) => (
                          <div
                            key={impactIndex}
                            className="flex items-start gap-3 hover:translate-x-2 transition-all duration-300"
                          >
                            <div className="w-2 h-2 bg-secondary-accent rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground leading-relaxed text-lg">
                              {impact}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Skills strip */}
                      <div className="flex flex-wrap gap-2">
                        {item.skills.split(" | ").map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="px-3 py-2 bg-accent/50 text-accent-foreground rounded-md text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Journey summary */}
            <div className="mt-12 text-center">
              <div className="bg-white/60 backdrop-blur rounded-lg p-8 shadow-lg inline-block">
                <p className="text-primary font-bold font-heading text-xl mb-3">
                  The Thread That Connects It All:
                </p>
                <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
                  Every role taught me something new—from grassroots campaign
                  building to enterprise strategy execution. Now I bring this
                  full-spectrum experience to drive growth that actually sticks.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Strategic Philosophy */}
      <Card className="portfolio-card animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            My Strategic Philosophy
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "Five core principles that drive every decision, campaign, and
            creative breakthrough."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            These aren't just buzzwords—they're battle-tested principles that
            separate campaigns that fizzle from those that flourish. Every
            strategic decision I make flows from these foundational beliefs.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                principle: "Data-led decisions—not guesses",
                why: "Because intuition without insights is just expensive hope",
              },
              {
                principle: "Testing > assumptions",
                why: "Your audience will tell you what works—if you listen",
              },
              {
                principle: "Content for retention, not just reach",
                why: "Loyal customers are worth 10x more than viral moments",
              },
              {
                principle: "Cross-channel coherence",
                why: "Your brand should feel like one voice, not a choir of chaos",
              },
              {
                principle: "User journey as the foundation",
                why: "Every touchpoint is a moment to build trust—or break it",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-gradient-to-r from-primary/5 to-secondary-accent/5 hover:from-primary/10 hover:to-secondary-accent/10 transition-all duration-300 hover:shadow-md border-l-4 border-l-secondary-accent hover:translate-x-2"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary-accent text-white rounded-full flex items-center justify-center text-sm font-bold font-heading flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-xl font-semibold font-heading text-primary mb-3">
                      {item.principle}
                    </div>
                    <div className="text-base text-muted-foreground italic leading-relaxed">
                      {item.why}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Why Partner With Me */}
      <Card className="portfolio-card bg-gradient-to-br from-primary/5 to-secondary-accent/5 animate-fade-in">
        <CardContent className="p-8">
          <h2 className="text-4xl font-bold font-heading mb-6 text-primary animate-fade-in-up">
            Why Brands Choose Me
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "It's not just about what I do—it's about how I think, adapt, and
            deliver."
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in-up">
            Every partnership is built on trust, results, and the ability to see
            opportunities where others see obstacles. Here's what sets my
            approach apart from the crowd.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              {
                icon: <Users className="text-primary" size={32} />,
                title: "Full-Funnel Fluency",
                description:
                  "I see the complete customer journey—not just touchpoints",
              },
              {
                icon: (
                  <TrendingUp className="text-secondary-accent" size={32} />
                ),
                title: "Agency + In-House Adaptability",
                description:
                  "Whether scrappy startup or enterprise scale, I speak your language",
              },
              {
                icon: <Zap className="text-info" size={32} />,
                title: "Lightning-Fast Learning",
                description:
                  "New industry? New challenge? I turn curiosity into capability",
              },
              {
                icon: <Star className="text-warning" size={32} />,
                title: "Purpose-Driven Passion",
                description:
                  "I don't just run campaigns—I build movements that matter",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-white/60 backdrop-blur hover:bg-white/80 transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 bg-white rounded-lg shadow-md">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xl font-semibold font-heading text-primary mb-3">
                      {item.title}
                    </div>
                    <div className="text-muted-foreground text-lg leading-relaxed">
                      {item.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button
              variant="contact"
              size="lg"
              className="hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="mailto:sreyaaa439@gmail.com">
                Let's Start a Conversation
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Final CTA Section */}
      <section className="text-center py-20 relative animate-fade-in">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary-accent/10 rounded-2xl -z-10"></div>
        <div className="space-y-6">
          <div className="inline-block bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium animate-scale-in">
            ✨ Currently Available for New Projects
          </div>
          <h2 className="text-5xl md:text-6xl font-bold font-heading gradient-text mb-4 animate-fade-in-up">
            Ready to Turn Strategy
            <br />
            into Your Success Story?
          </h2>
          <p className="text-xl font-semibold font-heading text-secondary-accent mb-4 animate-fade-in-up">
            "Whether you're scaling a startup or optimizing enterprise
            campaigns."
          </p>
          <p className="text-lg text-muted-foreground mb-2 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
            Let's build growth that sticks. Every great campaign starts with a
            conversation about what's possible.
          </p>
          <p className="text-lg text-secondary-accent font-medium mb-8 animate-fade-in-up">
            MSc Digital Marketing Strategy • Dublin & Remote-Ready • Fast
            Learner • Growth Focused
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 animate-scale-in">
            <Button
              variant="contact"
              size="lg"
              className="hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="mailto:sreyaaa439@gmail.com">
                <Mail className="mr-2" /> Let's Build Something Bold
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-all duration-300"
              asChild
            >
              <a
                href="https://www.linkedin.com/in/sreyaa-pk/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="mr-2" /> View My Full Journey
              </a>
            </Button>
          </div>
          <div className="bg-white/60 backdrop-blur rounded-lg p-8 max-w-[80%] mx-auto mt-6 inline-block shadow-lg">
            <p className="text-lg font-bold font-heading text-primary mb-3">
              What happens next?
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Email me your biggest growth challenge → I'll send you a strategic
              framework within 48 hours → We'll schedule a call to discuss
              implementation
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
