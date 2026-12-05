import { Helmet } from 'react-helmet-async';

const SEO = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website',
    author = 'LIVINTINFRA'
}) => {
    const defaultTitle = 'LIVINTINFRA - Infrastructure & Interior Design Services in Mumbai';
    const defaultDescription = 'Leading infrastructure and interior design company in Mumbai. Expert construction management, civil engineering, glazing work, and modern interior design services. 2+ years experience, 50+ successful projects.';
    const defaultKeywords = 'infrastructure, interior design, construction management, civil engineering, Mumbai, building construction, home interiors, office design, renovation, glazing work';
    const defaultImage = 'https://livintinfra.com/logo.png';
    const siteUrl = 'https://livintinfra.com';

    const seoTitle = title ? `${title} | LIVINTINFRA` : defaultTitle;
    const seoDescription = description || defaultDescription;
    const seoKeywords = keywords || defaultKeywords;
    const seoImage = image || defaultImage;
    const seoUrl = url ? `${siteUrl}${url}` : siteUrl;

    return (
        <Helmet>
            {/* Basic Meta Tags */}
            <title>{seoTitle}</title>
            <meta name="description" content={seoDescription} />
            <meta name="keywords" content={seoKeywords} />
            <meta name="author" content={author} />
            <link rel="canonical" href={seoUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={seoUrl} />
            <meta property="og:title" content={seoTitle} />
            <meta property="og:description" content={seoDescription} />
            <meta property="og:image" content={seoImage} />
            <meta property="og:site_name" content="LIVINTINFRA" />
            <meta property="og:locale" content="en_IN" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={seoUrl} />
            <meta name="twitter:title" content={seoTitle} />
            <meta name="twitter:description" content={seoDescription} />
            <meta name="twitter:image" content={seoImage} />
        </Helmet>
    );
};

export default SEO;
