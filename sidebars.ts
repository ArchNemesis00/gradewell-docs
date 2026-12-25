import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import apiSidebar from './docs/api/sidebar';

const sidebars: SidebarsConfig = {
  docs: [
    'index',
    {
      type: 'category',
      label: 'Get started',
      collapsed: false,
      items: ['quickstart', 'authentication', 'concepts'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: false,
      items: [
        {type: 'link', label: 'API reference', href: '/api/gradewell-api'},
        'errors',
        'limits-and-pagination',
      ],
    },
  ],
  api: apiSidebar,
};

export default sidebars;
