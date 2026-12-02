import AgencyNavLink from './AgencyNavLink';
import ServiceNavigation from './ServiceNavigation';

export default function AgencyNavigationItems() {
  return <>
    <ServiceNavigation />
    <ServiceNavigation label="Industries" />
    <AgencyNavLink href="/process/">Process</AgencyNavLink>
    <AgencyNavLink href="/about/">About</AgencyNavLink>
    <AgencyNavLink href="/contact/">Contact</AgencyNavLink>
  </>;
}
