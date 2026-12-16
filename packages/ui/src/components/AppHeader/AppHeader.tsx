import React, { useCallback } from "react";
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenu,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderGlobalAction,
  SkipToContent,
} from "@carbon/react";
import {
  Light,
  Asleep,
  Debug,
  Help,
  UserAvatar,
} from "@carbon/icons-react";
import { useSWAPPSBranding, useSWAPPSTheme } from "../../theme";
import { useNavOverflow } from "./useNavOverflow";
import "./AppHeader.css";

export interface NavigationItem {
  label: string;
  href: string;
}

export interface AdminConfig {
  label?: string;
  href: string;
  visible?: boolean;
}

export interface UtilityConfig {
  themeToggle?: boolean;
  reportBug?: { onClick: () => void; label?: string };
  help?: { href?: string; onClick?: () => void; label?: string };
  account?: { onClick: () => void; label?: string };
}

export interface AppHeaderProps {
  /** Name of the organization or laboratory (e.g., "SLAC") */
  orgName?: string;
  /** Application title displayed in the header */
  appTitle: string;
  /** Navigation links rendered in the header bar */
  navigation?: NavigationItem[];
  /** URL for the header title link */
  homeHref?: string;
  /** Accessible label for the skip-to-content link */
  skipToContentLabel?: string;
  /** Optional logo element rendered before the header name */
  logo?: React.ReactNode;
  /** Optional search element rendered after the application title */
  search?: React.ReactNode;
  /** Optional admin link configuration */
  admin?: AdminConfig;
  /** Standardized utility controls (theme, bug report, help, account) */
  utilities?: UtilityConfig;
  /**
   * Component used to render the header's links (`homeHref` and `navigation`) instead of `<a>`,
   * such as a client-side router's link. It receives `href` and `children`, plus Carbon's
   * `className`, `ref`, `tabIndex` and `aria-current`, and must render an `<a>` with them.
   */
  linkAs?: React.ElementType;
  /**
   * Called with the `href` of `admin` and `utilities.help` when they're clicked,
   * for example to navigate with a client-side router. Defaults to a full page load.
   */
  onNavigate?: (href: string) => void;
  /** Label for the overflow dropdown when navigation items don't fit */
  overflowLabel?: string;
  /** Accessible label for the overall header landmark */
  "aria-label"?: string;
}

function navigateWithPageLoad(href: string) {
  window.location.href = href;
}

export function AppHeader({
  orgName,
  appTitle,
  navigation = [],
  homeHref = "/",
  skipToContentLabel = "Skip to main content",
  logo,
  search,
  admin,
  utilities,
  linkAs,
  onNavigate = navigateWithPageLoad,
  overflowLabel = "More",
  "aria-label": ariaLabel,
}: AppHeaderProps) {
  const branding = useSWAPPSBranding();
  const { config, setConfig } = useSWAPPSTheme();

  const resolvedOrgName = orgName ?? (branding.organizationName || undefined);
  const resolvedLogo =
    logo ??
    (branding.logoUrl ? (
      <img
        src={branding.logoUrl}
        alt={resolvedOrgName ?? ""}
        height={20}
        className="swapps-header__logo-img"
      />
    ) : undefined);

  const headerLabel =
    ariaLabel ??
    `${resolvedOrgName ? resolvedOrgName + " " : ""}${appTitle}`;

  const toggleTheme = useCallback(() => {
    setConfig({
      ...config,
      appearance: config.appearance === "light" ? "dark" : "light",
    });
  }, [config, setConfig]);

  const showAdmin = admin && admin.visible !== false;
  const hasHelp =
    utilities?.help && (utilities.help.onClick || utilities.help.href);
  const hasGlobalBar =
    utilities?.themeToggle ||
    utilities?.reportBug ||
    hasHelp ||
    utilities?.account;

  const adminChildOffset = showAdmin ? 1 : 0;
  const { wrapperRef, visibleCount } = useNavOverflow(
    navigation.length,
    adminChildOffset
  );

  const visibleNav = navigation.slice(0, visibleCount);
  const overflowNav = navigation.slice(visibleCount);

  return (
    <Header aria-label={headerLabel} className="swapps-header">
      <SkipToContent>{skipToContentLabel}</SkipToContent>

      {resolvedLogo && (
        <div className="swapps-header__logo">{resolvedLogo}</div>
      )}

      <HeaderName as={linkAs} href={homeHref} prefix={resolvedOrgName}>
        {appTitle}
      </HeaderName>

      {search && (
        <div className="swapps-header__search">{search}</div>
      )}

      {(navigation.length > 0 || showAdmin) && (
        <div ref={wrapperRef} className="swapps-header__nav-wrapper">
          <HeaderNavigation aria-label="Main navigation">
            {showAdmin && (
              <HeaderMenuItem
                href={admin!.href}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  onNavigate(admin!.href);
                }}
              >
                {admin!.label ?? "Admin"}
              </HeaderMenuItem>
            )}
            {visibleNav.map((item) => (
              <HeaderMenuItem key={item.href} as={linkAs} href={item.href}>
                {item.label}
              </HeaderMenuItem>
            ))}
            {overflowNav.length > 0 && (
              <HeaderMenu
                menuLinkName={overflowLabel}
                aria-label={overflowLabel}
              >
                {overflowNav.map((item) => (
                  <HeaderMenuItem key={item.href} as={linkAs} href={item.href}>
                    {item.label}
                  </HeaderMenuItem>
                ))}
              </HeaderMenu>
            )}
          </HeaderNavigation>
        </div>
      )}

      {hasGlobalBar && (
        <HeaderGlobalBar>
          {utilities?.themeToggle && (
            <HeaderGlobalAction
              aria-label={
                config.appearance === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
              onClick={toggleTheme}
              tooltipAlignment="end"
            >
              {config.appearance === "light" ? (
                <Asleep size={20} />
              ) : (
                <Light size={20} />
              )}
            </HeaderGlobalAction>
          )}

          {utilities?.reportBug && (
            <HeaderGlobalAction
              aria-label={utilities.reportBug.label ?? "Report a bug"}
              onClick={utilities.reportBug.onClick}
              tooltipAlignment="end"
            >
              <Debug size={20} />
            </HeaderGlobalAction>
          )}

          {hasHelp && (
            <HeaderGlobalAction
              aria-label={utilities!.help!.label ?? "Help"}
              onClick={
                utilities!.help!.onClick ??
                (utilities!.help!.href
                  ? () => onNavigate(utilities!.help!.href!)
                  : undefined)
              }
              tooltipAlignment="end"
            >
              <Help size={20} />
            </HeaderGlobalAction>
          )}

          {utilities?.account && (
            <HeaderGlobalAction
              aria-label={utilities.account.label ?? "Account"}
              onClick={utilities.account.onClick}
              tooltipAlignment="end"
            >
              <UserAvatar size={20} />
            </HeaderGlobalAction>
          )}

        </HeaderGlobalBar>
      )}
    </Header>
  );
}
