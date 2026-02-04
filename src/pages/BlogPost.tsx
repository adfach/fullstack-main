import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import NotFound from './NotFound';

const BlogPost = () => {
    const { slug } = useParams();
    const { t } = useLanguage();

    const article = t.blog.articles.find((a: any) => a.slug === slug);

    if (!article) {
        return <NotFound />;
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <article className="container mx-auto px-4 max-w-3xl">
                <Link to="/">
                    <Button variant="ghost" className="mb-8 gap-2 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="h-4 w-4" />
                        {t.allProjects?.backToHome || 'Back to Home'}
                    </Button>
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="aspect-video w-full rounded-2xl overflow-hidden mb-8 bg-muted">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {article.date}
                        </span>
                        <span className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {article.readTime}
                        </span>
                    </div>

                    <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
                        {article.title}
                    </h1>

                    <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground whitespace-pre-wrap">
                        {article.content}
                    </div>
                </motion.div>
            </article>
        </div>
    );
};

export default BlogPost;
