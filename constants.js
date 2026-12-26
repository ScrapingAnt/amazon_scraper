module.exports = {
    limit: {
        retry: 3,
        blockedRetry: 10,
        product: 500,
    },
    supported_countries: [
        'ae', // United Arab Emirates (the)
        'br', // Brasilia
        'cn', // China
        'de', // Germany
        'es', // Spain
        'fr', // France
        'gb', // United Kingdom (the)
        'hk', // Hong Kong
        'in', // India
        'it', // Italy
        'il', // Israel
        'jp', // Japan
        'nl', // Netherlands (the)
        'ru', // Russia
        'sa', // Saudi Arabia
        'us', // USA
    ],
    supported_proxy_types: ['datacenter', 'residential'],
    supported_filetypes: {
        xls: 'xls',
        csv: 'csv'
    },
    defaultItemLimit: 10,
    defaultAmazonUrl: 'amazon.com'
};