
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjects } from '@/data/allProjects';
import { useLanguage } from '@/contexts/LanguageContext';

const AllProjects = () => {
    const { t, language } = useLanguage();
    const projects = getProjects(language);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <Header />

            <main className="flex-grow pt-24 pb-16">
                <div className="container mx-auto px-4">
                    <div className="mb-8">
                        <Link to="/">
                            <Button variant="ghost" className="gap-2 pl-0 hover:pl-2 transition-all">
                                <ArrowLeft className="h-4 w-4" />
                                {t.allProjects.backToHome}
                            </Button>
                        </Link>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl font-bold mb-4">{t.allProjects.title}</h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            {t.allProjects.subtitle}
                        </p>
                    </motion.div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                            >
                                <Card className="h-full bg-card border-border hover:border-primary/50 hover:shadow-lg transition-all group overflow-hidden flex flex-col">
                                    {/* Project Image */}
                                    <div className="h-48 overflow-hidden relative">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                            <Button size="sm" variant="secondary" className="gap-2" disabled>
                                                <ExternalLink className="h-4 w-4" /> {t.allProjects.demo}
                                            </Button>
                                            <Button size="sm" variant="secondary" className="gap-2" disabled>
                                                <Github className="h-4 w-4" /> {t.allProjects.code}
                                            </Button>
                                        </div>
                                    </div>

                                    <CardHeader className="pb-3 flex-grow-0">
                                        <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors line-clamp-1">
                                            {project.title}
                                        </CardTitle>
                                        <CardDescription className="text-sm leading-relaxed line-clamp-2">
                                            {project.description}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="space-y-4 flex-grow flex flex-col justify-end">
                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech) => (
                                                <Badge
                                                    key={tech}
                                                    variant="outline"
                                                    className="text-xs font-mono border-border text-foreground"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AllProjects;
