import { ROLES, STAFF_ROLES } from '../constants/roles';

export interface NavItem {
  label: string;
  route: string;
  icon: string;
  roles: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Tableau de bord', route: '/dashboard', icon: '🏠', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] },
  { label: 'Mon profil', route: '/my-profile', icon: '👤', roles: [ROLES.CANDIDAT] },
  { label: 'Offres d\'emploi', route: '/offers', icon: '💼', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] },
  { label: 'Mes candidatures', route: '/recruitment', icon: '📋', roles: [ROLES.CANDIDAT] },
  { label: 'Candidats', route: '/candidates', icon: '👥', roles: STAFF_ROLES },
  { label: 'Entretiens', route: '/interviews', icon: '📅', roles: STAFF_ROLES },
  { label: 'Processus', route: '/recruitment', icon: '🔄', roles: STAFF_ROLES },
  { label: 'Offres d\'embauche', route: '/employment-offers', icon: '📝', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] },
  { label: 'Rapports', route: '/reports', icon: '📊', roles: STAFF_ROLES },
  { label: 'Messagerie', route: '/messages', icon: '💬', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] },
  { label: 'Notifications', route: '/notifications', icon: '🔔', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] },
  { label: 'Administration', route: '/admin', icon: '⚙️', roles: [ROLES.RESPONSABLE_RH] },
  { label: 'Assistant IA', route: '/chatbot', icon: '🤖', roles: [ROLES.CANDIDAT, ...STAFF_ROLES] }
];

export interface DashboardModule {
  title: string;
  description: string;
  route: string;
  icon: string;
  roles: string[];
}

export const DASHBOARD_MODULES: DashboardModule[] = [
  {
    title: 'Assistant IA',
    description: 'Conseils carrière et recrutement',
    route: '/chatbot',
    icon: '🤖',
    roles: [ROLES.CANDIDAT, ...STAFF_ROLES]
  },
  {
    title: 'Offres d\'emploi',
    description: 'Consulter et postuler aux offres',
    route: '/offers',
    icon: '💼',
    roles: [ROLES.CANDIDAT, ...STAFF_ROLES]
  },
  {
    title: 'Mon profil',
    description: 'Votre profil candidat',
    route: '/my-profile',
    icon: '👤',
    roles: [ROLES.CANDIDAT]
  },
  {
    title: 'Mes candidatures',
    description: 'Suivi de vos candidatures',
    route: '/recruitment',
    icon: '📋',
    roles: [ROLES.CANDIDAT]
  },
  {
    title: 'Candidats',
    description: 'Gérer le vivier de talents',
    route: '/candidates',
    icon: '👥',
    roles: STAFF_ROLES
  },
  {
    title: 'Entretiens',
    description: 'Planifier et évaluer',
    route: '/interviews',
    icon: '📅',
    roles: STAFF_ROLES
  },
  {
    title: 'Processus',
    description: 'Pipeline de recrutement',
    route: '/recruitment',
    icon: '🔄',
    roles: STAFF_ROLES
  },
  {
    title: 'Rapports',
    description: 'Statistiques et métriques',
    route: '/reports',
    icon: '📊',
    roles: STAFF_ROLES
  },
  {
    title: 'Administration',
    description: 'Utilisateurs et paramètres',
    route: '/admin',
    icon: '⚙️',
    roles: [ROLES.RESPONSABLE_RH]
  },
  {
    title: 'Messagerie',
    description: 'Échanges avec les candidats',
    route: '/messages',
    icon: '💬',
    roles: STAFF_ROLES
  },
  {
    title: 'Notifications',
    description: 'Alertes et mises à jour',
    route: '/notifications',
    icon: '🔔',
    roles: [ROLES.CANDIDAT, ...STAFF_ROLES]
  }
];
