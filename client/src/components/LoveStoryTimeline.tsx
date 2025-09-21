import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, MapPin, Calendar, Star } from 'lucide-react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// TODO: Replace with real relationship milestones
const timelineEvents: TimelineEvent[] = [
  {
    date: "First Meeting",
    title: "When Our Eyes First Met",
    description: "That magical moment when time stood still and I knew my life was about to change forever.",
    icon: <Heart className="w-5 h-5 fill-current" />
  },
  {
    date: "First Date",
    title: "Coffee & Conversations",
    description: "Three hours felt like three minutes as we talked about everything and nothing, laughing until our cheeks hurt.",
    icon: <MapPin className="w-5 h-5" />
  },
  {
    date: "First 'I Love You'",
    title: "Three Little Words",
    description: "Under the starlit sky, those words escaped my lips as naturally as breathing - because loving you is as essential as air.",
    icon: <Star className="w-5 h-5 fill-current" />
  },
  {
    date: "Moving In Together",
    title: "Building Our Home",
    description: "Every box unpacked, every picture hung, every morning coffee shared - creating our little piece of heaven on earth.",
    icon: <Calendar className="w-5 h-5" />
  }
];

export default function LoveStoryTimeline() {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="timeline-title">
            Our Journey Together
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every step of our love story has led us to this perfect moment
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-primary/30 h-full hidden md:block"></div>

          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-8 md:mb-16 ${
                index % 2 === 0 ? 'md:pr-1/2 md:text-right' : 'md:pl-1/2 md:ml-auto'
              }`}
              data-testid={`timeline-event-${index}`}
            >
              {/* Timeline Icon */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground hidden md:flex z-10">
                {event.icon}
              </div>

              <Card className="hover-elevate transition-all duration-300 max-w-md">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3 md:hidden">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
                      {event.icon}
                    </div>
                    <span className="text-sm font-medium text-primary" data-testid={`event-date-${index}`}>
                      {event.date}
                    </span>
                  </div>
                  
                  <span className="text-sm font-medium text-primary hidden md:block mb-2" data-testid={`event-date-desktop-${index}`}>
                    {event.date}
                  </span>
                  
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3" data-testid={`event-title-${index}`}>
                    {event.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed" data-testid={`event-description-${index}`}>
                    {event.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}