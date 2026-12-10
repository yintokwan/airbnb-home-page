import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Navigation.css";

export type NavigationType = "Main Navigation" | "Expanded Stays Navigation";

export interface NavigationProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Type */
  type?: NavigationType;
  /** Search button click handler */
  onSearch?: () => void;
  /** User menu click handler */
  onUserMenuClick?: () => void;
  /** Anywhere field click handler */
  onAnywhereClick?: () => void;
  /** Any week field click handler */
  onAnyWeekClick?: () => void;
  /** Add guests field click handler */
  onAddGuestsClick?: () => void;
  children?: ReactNode;
}

export const Navigation = forwardRef<HTMLDivElement, NavigationProps>(function Navigation(
  { type = "Main Navigation", className, onSearch, onUserMenuClick, onAnywhereClick, onAnyWeekClick, onAddGuestsClick, children, ...rest },
  ref,
) {
  const isExpanded = type === "Expanded Stays Navigation";
  const isMain = type === "Main Navigation";

  return (
    <nav
      ref={ref}
      className={`ds-navigation ${isExpanded ? "ds-navigation--expanded" : "ds-navigation--main"} ${className || ""}`}
      data-testid="ds-navigation"
      {...rest}
    >
      {isMain && (
        <>
          <div className="ds-navigation__logo" data-name="Logo">
            <img src="/images/airbnb-logo.png" alt="Airbnb" className="ds-navigation__logo-img" />
          </div>
          <div className="ds-navigation__search" data-name="Drop down">
            <div className="ds-navigation__search-fields">
              <button type="button" className="ds-navigation__search-field" data-testid="nav-search-anywhere" onClick={onAnywhereClick}>
                <span className="ds-navigation__search-label">Anywhere</span>
              </button>
              <div className="ds-navigation__divider" />
              <button type="button" className="ds-navigation__search-field" data-testid="nav-search-anyweek" onClick={onAnyWeekClick}>
                <span className="ds-navigation__search-label">Any week</span>
              </button>
              <div className="ds-navigation__divider" />
              <button type="button" className="ds-navigation__search-field ds-navigation__search-field--muted" data-testid="nav-search-guests" onClick={onAddGuestsClick}>
                <span>Add guests</span>
              </button>
            </div>
            <button type="button" className="ds-navigation__search-button" aria-label="Search" onClick={onSearch} data-testid="nav-search-button">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7 1C3.686 1 1 3.686 1 7s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 11c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z" fill="currentColor"/>
                <path d="M11.5 10.5l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <div className="ds-navigation__actions">
            <a href="#" className="ds-navigation__host-link">Become a Host</a>
            <button type="button" className="ds-navigation__user-menu" aria-label="User menu" onClick={onUserMenuClick} data-testid="nav-user-menu">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 8a3 3 0 100-6 3 3 0 000 6zm0 2c-3.314 0-6 1.79-6 4v1h12v-1c0-2.21-2.686-4-6-4z" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </>
      )}
      {isExpanded && (
        <>
          <div className="ds-navigation__expanded-field" data-testid="nav-expanded-where">
            <span className="ds-navigation__expanded-label">Where</span>
            <span className="ds-navigation__expanded-value">Search destinations</span>
          </div>
          <div className="ds-navigation__expanded-divider" />
          <div className="ds-navigation__expanded-field" data-testid="nav-expanded-checkin">
            <span className="ds-navigation__expanded-label">Check-in</span>
            <span className="ds-navigation__expanded-value">Add dates</span>
          </div>
          <div className="ds-navigation__expanded-divider" />
          <div className="ds-navigation__expanded-field" data-testid="nav-expanded-checkout">
            <span className="ds-navigation__expanded-label">Check-out</span>
            <span className="ds-navigation__expanded-value">Add dates</span>
          </div>
          <div className="ds-navigation__expanded-divider" />
          <div className="ds-navigation__expanded-field" data-testid="nav-expanded-who">
            <span className="ds-navigation__expanded-label">Who</span>
            <span className="ds-navigation__expanded-value">Add guests</span>
          </div>
          <button type="button" className="ds-navigation__search-button ds-navigation__search-button--large" aria-label="Search" onClick={onSearch} data-testid="nav-search-button-large">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 1C3.686 1 1 3.686 1 7s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 11c-2.757 0-5-2.243-5-5s2.243-5 5-5 5 2.243 5 5-2.243 5-5 5z" fill="currentColor"/>
              <path d="M11.5 10.5l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </>
      )}
      {children}
    </nav>
  );
});
