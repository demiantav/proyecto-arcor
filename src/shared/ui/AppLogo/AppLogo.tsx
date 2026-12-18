import logoUrl from '@/assets/brand/logo-grupo-arcor.png';

export interface AppLogoProps {
  className?: string;
  alt?: string;
}

export function AppLogo({ className, alt = 'Grupo Arcor' }: AppLogoProps) {
  return <img src={logoUrl} alt={alt} className={className} width={125} height={88} />;
}
