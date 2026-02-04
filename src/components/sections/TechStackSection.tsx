import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Server, Database, Cloud } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TechStackSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = [
    {
      icon: Code2,
      data: t.techStack.frontend,
      gradient: 'from-blue-500/10 to-cyan-500/10',
      iconColor: 'text-blue-500',
    },
    {
      icon: Server,
      data: t.techStack.backend,
      gradient: 'from-green-500/10 to-emerald-500/10',
      iconColor: 'text-green-500',
    },
    {
      icon: Database,
      data: t.techStack.database,
      gradient: 'from-purple-500/10 to-violet-500/10',
      iconColor: 'text-purple-500',
    },
    {
      icon: Cloud,
      data: t.techStack.devops,
      gradient: 'from-orange-500/10 to-amber-500/10',
      iconColor: 'text-orange-500',
    },
  ];

  return (
    <section id="tech-stack" className="py-20 lg:py-32">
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
            {t.techStack.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.techStack.subtitle}
          </p>
        </motion.div>

        {/* Tech Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.data.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            >
              <Card className={`h-full bg-gradient-to-br ${category.gradient} border-border/50 hover:border-primary/50 transition-colors group`}>
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 rounded-lg bg-background/80 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <category.icon className={`h-6 w-6 ${category.iconColor}`} />
                  </div>
                  <CardTitle className="text-lg text-foreground">
                    {category.data.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {category.data.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.data.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs font-mono bg-background/60 text-foreground hover:bg-background"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
