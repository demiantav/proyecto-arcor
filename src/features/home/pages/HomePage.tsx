import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  ClipboardList,
  LifeBuoy,
  LogOut,
  Megaphone,
  Star,
  type LucideIcon,
} from 'lucide-react';
import { useDemoData } from '@/app/DemoDataContext';
import { useAuth } from '@/features/auth/AuthContext';
import { AppLogo } from '@/shared/ui/AppLogo/AppLogo';
import { Button } from '@/shared/ui/Button/Button';
import styles from './HomePage.module.css';

interface MenuEntry {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

export function HomePage() {
  const { user, logout } = useAuth();
  const { activeCampaign, pdvs } = useDemoData();
  const navigate = useNavigate();

  if (!user) {
    return null;
  }

  const firstName = user.name.split(' ')[0];

  const menuEntries: MenuEntry[] = [
    {
      to: '/objetivos',
      label: 'Objetivos',
      description: 'Comercios y objetivos de tu ruta',
      icon: ClipboardList,
    },
    ...(activeCampaign
      ? [
          {
            to: '/campanas',
            label: 'Campañas',
            description: activeCampaign.name,
            icon: Megaphone,
          },
        ]
      : []),
    {
      to: '/cumplimiento',
      label: 'Cumplimiento',
      description: 'Resumen de tu recorrido',
      icon: ChartNoAxesColumnIncreasing,
    },
    {
      to: '/foto-estrella',
      label: 'Foto Estrella',
      description: 'Destacá la mejor exhibición',
      icon: Star,
    },
    {
      to: '/ayuda',
      label: 'Ayuda',
      description: 'Preguntas frecuentes y soporte',
      icon: LifeBuoy,
    },
  ];

  function handleLogout() {
    logout();
    navigate('/ingresar', { replace: true });
  }

  return (
    <div className={`${styles.page} page-enter`}>
      <div className={styles.content}>
        <header className={styles.header}>
          <AppLogo className={styles.logo} />
          <div className={styles.userRow}>
            <span className={styles.avatar} aria-hidden="true">
              {user.initials}
            </span>
            <div>
              <h1 className={styles.title}>Hola, {firstName}</h1>
              <p className={styles.subtitle}>Elegí una sección para empezar tu recorrido de hoy.</p>
            </div>
          </div>
          <p className={styles.route}>
            {user.routeName} · {pdvs.length} comercios asignados
          </p>
        </header>

        <nav className={styles.menu} aria-label="Secciones principales">
          {menuEntries.map((entry) => {
            const Icon = entry.icon;
            return (
              <Link key={entry.to} to={entry.to} className={styles.menuItem}>
                <span className={styles.menuIcon} aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className={styles.menuText}>
                  <span className={styles.menuLabel}>{entry.label}</span>
                  <span className={styles.menuDescription}>{entry.description}</span>
                </span>
                <ChevronRight className={styles.menuChevron} size={22} aria-hidden="true" />
              </Link>
            );
          })}
        </nav>

        <div className={styles.footer}>
          <Button variant="secondary" onClick={handleLogout} icon={<LogOut size={18} />}>
            Salir
          </Button>
          <p className={styles.footnote}>Demo con datos ficticios · Sin backend real</p>
        </div>
      </div>
    </div>
  );
}
