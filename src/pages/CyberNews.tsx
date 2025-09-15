import React, { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  Bug, 
  FileText, 
  Globe, 
  ExternalLink, 
  Clock, 
  Filter,
  Search
} from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  publishedAt: string;
  source: string;
  category: 'breach' | 'vulnerability' | 'threat' | 'policy' | 'general';
}

const CyberNews: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'breach' | 'vulnerability' | 'threat' | 'policy' | 'general'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const newsItems: NewsItem[] = [
    {
      id: '1',
      title: 'Major Healthcare Provider Suffers Data Breach Affecting 2M Patients',
      summary: 'Ransomware attack compromises sensitive medical records and personal information. Investigation ongoing with federal authorities.',
      url: 'https://cyberscoop.com',
      publishedAt: '2024-01-15T10:30:00Z',
      source: 'CyberScoop',
      category: 'breach'
    },
    {
      id: '2',
      title: 'Critical Zero-Day Vulnerability Found in Popular VPN Software',
      summary: 'Security researchers discover flaw that could allow remote code execution. Patch available for immediate deployment.',
      url: 'https://thehackernews.com',
      publishedAt: '2024-01-14T15:45:00Z',
      source: 'The Hacker News',
      category: 'vulnerability'
    },
    {
      id: '3',
      title: 'New Phishing Campaign Targets Financial Institutions',
      summary: 'Sophisticated attack uses AI-generated content to bypass email filters. Banks issue warnings to customers.',
      url: 'https://krebsonsecurity.com',
      publishedAt: '2024-01-14T09:20:00Z',
      source: 'KrebsOnSecurity',
      category: 'threat'
    },
    {
      id: '4',
      title: 'EU Proposes New Cybersecurity Regulations for Critical Infrastructure',
      summary: 'Stricter requirements for incident reporting and security measures. Public consultation period now open.',
      url: 'https://securityweek.com',
      publishedAt: '2024-01-13T14:15:00Z',
      source: 'SecurityWeek',
      category: 'policy'
    },
    {
      id: '5',
      title: 'AI-Powered Security Tools Show 40% Improvement in Threat Detection',
      summary: 'Machine learning algorithms help identify previously unknown attack patterns and reduce false positives significantly.',
      url: 'https://darkreading.com',
      publishedAt: '2024-01-13T11:30:00Z',
      source: 'Dark Reading',
      category: 'general'
    },
    {
      id: '6',
      title: 'Massive Botnet Targeting IoT Devices Discovered',
      summary: 'Researchers uncover network of 100,000+ compromised smart devices used for cryptocurrency mining operations.',
      url: 'https://bleepingcomputer.com',
      publishedAt: '2024-01-12T16:20:00Z',
      source: 'BleepingComputer',
      category: 'threat'
    },
    {
      id: '7',
      title: 'New GDPR Fines Reach Record High of €1.2 Billion',
      summary: 'European regulators impose largest privacy penalty to date for systematic data protection violations.',
      url: 'https://techcrunch.com',
      publishedAt: '2024-01-12T13:45:00Z',
      source: 'TechCrunch',
      category: 'policy'
    },
    {
      id: '8',
      title: 'Supply Chain Attack Affects Major Software Distribution Platform',
      summary: 'Malicious code injected into popular development tools, affecting thousands of downstream applications.',
      url: 'https://arstechnica.com',
      publishedAt: '2024-01-11T10:15:00Z',
      source: 'Ars Technica',
      category: 'breach'
    }
  ];

  const getCategoryIcon = (category: NewsItem['category']) => {
    switch (category) {
      case 'breach':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'vulnerability':
        return <Bug className="h-5 w-5 text-orange-500" />;
      case 'threat':
        return <Shield className="h-5 w-5 text-yellow-500" />;
      case 'policy':
        return <FileText className="h-5 w-5 text-blue-500" />;
      default:
        return <Globe className="h-5 w-5 text-gray-500" />;
    }
  };

  const getCategoryColor = (category: NewsItem['category']) => {
    switch (category) {
      case 'breach':
        return 'bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-400';
      case 'vulnerability':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-800/20 dark:text-orange-400';
      case 'threat':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400';
      case 'policy':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800/20 dark:text-gray-400';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const filteredNews = newsItems.filter(item => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const categories = [
    { value: 'all', label: 'All News', count: newsItems.length },
    { value: 'breach', label: 'Data Breaches', count: newsItems.filter(n => n.category === 'breach').length },
    { value: 'vulnerability', label: 'Vulnerabilities', count: newsItems.filter(n => n.category === 'vulnerability').length },
    { value: 'threat', label: 'Threats', count: newsItems.filter(n => n.category === 'threat').length },
    { value: 'policy', label: 'Policy & Legal', count: newsItems.filter(n => n.category === 'policy').length },
    { value: 'general', label: 'General', count: newsItems.filter(n => n.category === 'general').length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="h-8 w-8 text-cyan-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Latest Cyber Security News
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Stay informed about the latest cybersecurity threats, vulnerabilities, and industry developments
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search news articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              onClick={() => window.open(item.url, '_blank')}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-cyan-500/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getCategoryIcon(item.category)}
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="h-4 w-4" />
                  <span>{formatTimeAgo(item.publishedAt)}</span>
                </div>
              </div>

              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                {item.title}
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                {item.summary}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.source}
                </span>
                <div className="flex items-center space-x-1 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  <span className="text-sm">Read more</span>
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No news articles found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search terms or filters to find relevant articles.
            </p>
          </div>
        )}

        {/* Subscribe Section */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-200 dark:border-cyan-800 rounded-2xl p-8 text-center">
          <Shield className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Stay Ahead of Cyber Threats
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Get the latest cybersecurity news, threat intelligence, and security updates delivered directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
            />
            <button className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 whitespace-nowrap">
              Subscribe to Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CyberNews;