import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, GitFork, Star, Users, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const GitHubSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: GitFork, label: t.github.repositories, value: '45+' },
    { icon: Star, label: t.github.stars, value: '230+' },
    { icon: Github, label: t.github.contributions, value: '1,200+' },
    { icon: Users, label: t.github.followers, value: '150+' },
  ];

  // Simulated contribution graph data
  const contributionWeeks = Array.from({ length: 20 }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  const getIntensityClass = (value: number) => {
    const classes = [
      'bg-muted/30',
      'bg-primary/20',
      'bg-primary/40',
      'bg-primary/60',
      'bg-primary/80',
    ];
    return classes[value] || classes[0];
  };

  return (
    <section id="github" className="py-20 lg:py-32 bg-card/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {t.github.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.github.subtitle}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {stats.map((stat, index) => (
              <Card key={stat.label} className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Contribution Graph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="bg-card border-border overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    Contribution Activity
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 border-border text-foreground hover:bg-accent"
                    asChild
                  >
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {t.github.viewProfile}
                    </a>
                  </Button>
                </div>
                
                {/* Contribution Grid */}
                <div className="overflow-x-auto">
                  <div className="flex gap-1 min-w-fit">
                    {contributionWeeks.map((week, weekIndex) => (
                      <div key={weekIndex} className="flex flex-col gap-1">
                        {week.map((day, dayIndex) => (
                          <motion.div
                            key={dayIndex}
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : {}}
                            transition={{
                              duration: 0.2,
                              delay: 0.3 + (weekIndex * 7 + dayIndex) * 0.005,
                            }}
                            className={`w-3 h-3 rounded-sm ${getIntensityClass(day)}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Legend */}
                <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded-sm ${getIntensityClass(level)}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GitHubSection;
